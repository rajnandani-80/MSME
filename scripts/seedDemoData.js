import crypto from "node:crypto";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import mongoose from "mongoose";

import Organization from "../modules/organization/organizationModel.js";
import User from "../modules/user/userModel.js";
import Department from "../modules/department/departmentModel.js";
import Category from "../modules/category/categoryModel.js";
import Unit from "../modules/unit/unitModel.js";
import ApprovalRule from "../modules/approval-rule/approvalRuleModel.js";
import Vendor from "../modules/vendor/vendorModel.js";
import Product from "../modules/product/productModel.js";
import VendorOffer from "../modules/vendor-product-offer/vendorOfferModel.js";
import PurchaseRequest from "../modules/purchase-request/purchaseReqModel.js";
import PurchaseOrder from "../modules/purchase-order/purchaseOrderModel.js";
import GoodsReceipt from "../modules/goods-receipt/goodReceiptModel.js";
import Inventory from "../modules/inventory/inventoryModel.js";
import InventoryTransaction from "../modules/inventory/inventoryTransactionModel.js";
import AuditLog from "../modules/audit-log/auditLogModel.js";
import { adjustStock } from "../modules/inventory/inventoryService.js";
import { createGoodsReceiptService } from "../modules/goods-receipt/goodReceiptService.js";
import {
  acceptPurchaseOrderService,
  createPurchaseOrderService,
  dispatchPurchaseOrderService,
} from "../modules/purchase-order/purchaseOrderService.js";

dotenv.config();

const DEMO_ORG_EMAIL = "demo-organization@procurex.example";
const ACCOUNT_DEFINITIONS = [
  { key: "admin", name: "Demo Organization Admin", email: "demo.admin@procurex.example", role: "ORGANIZATION_ADMIN" },
  { key: "employee", name: "Demo Employee", email: "demo.employee@procurex.example", role: "EMPLOYEE", department: "Operations" },
  { key: "manager", name: "Demo Procurement Manager", email: "demo.manager@procurex.example", role: "PROCUREMENT_MANAGER", department: "Procurement" },
  { key: "warehouse", name: "Demo Warehouse Staff", email: "demo.warehouse@procurex.example", role: "WAREHOUSE_STAFF", department: "Warehouse" },
  { key: "finance", name: "Demo Finance User", email: "demo.finance@procurex.example", role: "FINANCE", department: "Procurement" },
  { key: "vendorOneUser", name: "Northstar Vendor User", email: "demo.vendor1@procurex.example", role: "VENDOR" },
  { key: "vendorTwoUser", name: "BluePeak Vendor User", email: "demo.vendor2@procurex.example", role: "VENDOR" },
];

const requireConfirmation = () => {
  if (!process.argv.includes("--confirm-demo-seed")) {
    throw new Error("Run with --confirm-demo-seed to create the isolated demo workspace.");
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("Refusing to seed demo data when NODE_ENV=production.");
  }
};

const getOrCreate = async (Model, filter, values) => {
  const existing = await Model.findOne(filter);
  if (existing) return { document: existing, created: false };
  return { document: await Model.create(values), created: true };
};

const main = async () => {
  requireConfirmation();
  const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/MSME";
  await mongoose.connect(mongoUri);
  console.log(`Connected to MongoDB database "${mongoose.connection.name}".`);

  const password = process.env.DEMO_SEED_PASSWORD || crypto.randomBytes(18).toString("base64url");
  const passwordHash = await bcrypt.hash(password, 12);
  const resetExistingPasswords = Boolean(process.env.DEMO_SEED_PASSWORD);
  const existingOrganization = await Organization.findOne({ email: DEMO_ORG_EMAIL });
  const existingSeedAccounts = await User.find({
    email: { $in: ACCOUNT_DEFINITIONS.map((account) => account.email) },
  });
  if (existingSeedAccounts.some((user) =>
    !existingOrganization || String(user.organizationId) !== String(existingOrganization._id)
  )) {
    throw new Error("A demo account email is already assigned outside the isolated demo organization.");
  }
  if (
    existingOrganization &&
    existingSeedAccounts.length < ACCOUNT_DEFINITIONS.length &&
    !process.env.DEMO_SEED_PASSWORD
  ) {
    throw new Error("The demo workspace is incomplete. Set DEMO_SEED_PASSWORD before adding missing demo accounts.");
  }

  const { document: organization, created: organizationCreated } = await getOrCreate(
    Organization,
    { email: DEMO_ORG_EMAIL },
    {
      name: "ProcureX Demo Workspace",
      email: DEMO_ORG_EMAIL,
      phone: "+91 90000 10000",
      address: {
        street: "100 Demo Avenue",
        city: "Pune",
        state: "Maharashtra",
        country: "India",
        pincode: "411001",
      },
      status: "ACTIVE",
    },
  );

  const existingAdmin = existingSeedAccounts.find((user) => user.email === "demo.admin@procurex.example");
  if (!organizationCreated && !existingAdmin && !process.env.DEMO_SEED_PASSWORD) {
    throw new Error("The demo workspace exists without its admin account. Set DEMO_SEED_PASSWORD and rerun.");
  }

  const adminUser = existingAdmin || await User.create({
    organizationId: organization._id,
    name: "Demo Organization Admin",
    email: "demo.admin@procurex.example",
    password: passwordHash,
    role: "ORGANIZATION_ADMIN",
    accountStatus: "ACTIVE",
    isEmailVerified: true,
  });
  if (existingAdmin && resetExistingPasswords) {
    adminUser.password = passwordHash;
    await adminUser.save();
  }
  if (String(adminUser.organizationId) !== String(organization._id)) {
    throw new Error("The demo admin email is already assigned to a different organization.");
  }
  const users = { admin: adminUser };
  const adminPasswordCreated = !existingAdmin || resetExistingPasswords;

  if (!organization.createdBy) {
    organization.createdBy = adminUser._id;
    await organization.save();
  }

  const departments = {};
  for (const [name, description] of [
    ["Operations", "Day-to-day business operations"],
    ["Procurement", "Sourcing and purchasing"],
    ["Warehouse", "Receiving and inventory control"],
  ]) {
    const result = await getOrCreate(
      Department,
      { organizationId: organization._id, name },
      { organizationId: organization._id, name, description, createdBy: adminUser._id },
    );
    departments[name] = result.document;
  }

  for (const definition of ACCOUNT_DEFINITIONS.filter((account) => account.role !== "VENDOR" && account.role !== "ORGANIZATION_ADMIN")) {
    const filter = { email: definition.email };
    const existing = await User.findOne(filter);
    if (existing) {
      if (resetExistingPasswords) {
        existing.password = passwordHash;
        await existing.save();
      }
      users[definition.key] = existing;
      continue;
    }

    const departmentId = definition.department ? departments[definition.department]._id : undefined;
    const values = {
      organizationId: organization._id,
      departmentId,
      name: definition.name,
      email: definition.email,
      password: passwordHash,
      role: definition.role,
      accountStatus: "ACTIVE",
      isEmailVerified: true,
    };
    const user = await User.create(values);
    users[definition.key] = user;
  }
  for (const department of Object.values(departments)) {
    if (!department.createdBy) {
      department.createdBy = users.admin._id;
      await department.save();
    }
  }

  const categories = {};
  for (const [name, description] of [
    ["IT Equipment", "Computers and office technology"],
    ["Safety and PPE", "Personal protective equipment"],
    ["Office Supplies", "Everyday office consumables"],
  ]) {
    const { document } = await getOrCreate(
      Category,
      { organizationId: organization._id, name },
      { organizationId: organization._id, name, description, createdBy: users.admin._id },
    );
    categories[name] = document;
  }

  const units = {};
  for (const [name, symbol] of [["Each", "EA"], ["Pair", "PR"], ["Ream", "REAM"]]) {
    const { document } = await getOrCreate(
      Unit,
      { organizationId: organization._id, name },
      { organizationId: organization._id, name, symbol, createdBy: users.admin._id },
    );
    units[name] = document;
  }

  await getOrCreate(
    ApprovalRule,
    { organizationId: organization._id, priority: 1 },
    {
      organizationId: organization._id,
      name: "Demo purchase approval",
      condition: { field: "amount", operator: ">=", value: 10000 },
      approverRole: "PROCUREMENT_MANAGER",
      priority: 1,
      isActive: true,
      createdBy: users.admin._id,
    },
  );

  const vendors = {};
  for (const [key, values] of [
    ["northstar", {
      companyName: "Northstar Office Supply",
      contactPerson: "Aarav Shah",
      email: "northstar@procurex.example",
      phone: "+91 90000 20001",
      gstNumber: "27DEMO0001A1Z5",
      address: "Pune, Maharashtra",
    }],
    ["bluepeak", {
      companyName: "BluePeak Safety Equipment",
      contactPerson: "Mira Joshi",
      email: "bluepeak@procurex.example",
      phone: "+91 90000 20002",
      gstNumber: "27DEMO0002A1Z4",
      address: "Mumbai, Maharashtra",
    }],
  ]) {
    const { document } = await getOrCreate(
      Vendor,
      { organizationId: organization._id, email: values.email },
      { ...values, organizationId: organization._id, status: "ACTIVE", createdBy: users.admin._id },
    );
    vendors[key] = document;
  }

  for (const [key, vendor] of [["vendorOneUser", vendors.northstar], ["vendorTwoUser", vendors.bluepeak]]) {
    if (!users[key]) {
      const definition = ACCOUNT_DEFINITIONS.find((account) => account.key === key);
      users[key] = await User.findOne({ email: definition.email });
      if (users[key] && resetExistingPasswords) {
        users[key].password = passwordHash;
        await users[key].save();
      }
      if (!users[key]) {
        users[key] = await User.create({
          organizationId: organization._id,
          vendorId: vendor._id,
          name: definition.name,
          email: definition.email,
          password: passwordHash,
          role: "VENDOR",
          accountStatus: "ACTIVE",
          isEmailVerified: true,
        });
      }
    } else if (resetExistingPasswords) {
      users[key].password = passwordHash;
      await users[key].save();
    }
    if (!users[key].vendorId) {
      users[key].vendorId = vendor._id;
      await users[key].save();
    }
    if (!vendor.userId) {
      vendor.userId = users[key]._id;
      await vendor.save();
    }
  }

  const productDefinitions = [
    { key: "laptop", name: "Demo Business Laptop", sku: "DEMO-IT-001", category: "IT Equipment", unit: "Each", description: "Business laptop for employee workstations" },
    { key: "gloves", name: "Demo Safety Gloves", sku: "DEMO-PPE-001", category: "Safety and PPE", unit: "Pair", description: "Protective work gloves" },
    { key: "paper", name: "Demo A4 Paper", sku: "DEMO-OFF-001", category: "Office Supplies", unit: "Ream", description: "A4 office printing paper" },
  ];
  const products = {};
  for (const definition of productDefinitions) {
    const { document } = await getOrCreate(
      Product,
      { organizationId: organization._id, name: definition.name },
      {
        organizationId: organization._id,
        name: definition.name,
        sku: definition.sku,
        categoryId: categories[definition.category]._id,
        unitId: units[definition.unit]._id,
        description: definition.description,
        createdBy: users.admin._id,
      },
    );
    products[definition.key] = document;
  }

  const offers = {};
  for (const [key, vendorKey, productKey, price, moq, leadTimeDays, status] of [
    ["laptop", "northstar", "laptop", 71000, 1, 7, "APPROVED"],
    ["gloves", "bluepeak", "gloves", 230, 10, 4, "APPROVED"],
    ["paper", "northstar", "paper", 320, 5, 3, "PENDING_APPROVAL"],
  ]) {
    const vendorKeyUser = vendorKey === "northstar" ? "vendorOneUser" : "vendorTwoUser";
    const { document } = await getOrCreate(
      VendorOffer,
      { vendorId: vendors[vendorKey]._id, productId: products[productKey]._id },
      {
        organizationId: organization._id,
        vendorId: vendors[vendorKey]._id,
        productId: products[productKey]._id,
        price,
        currency: "INR",
        moq,
        leadTimeDays,
        status,
        createdBy: users[vendorKeyUser]._id,
      },
    );
    offers[key] = document;
  }

  const requests = {};
  for (const [key, productKey, quantity, status, justification] of [
    ["pending", "gloves", 25, "PENDING", "Restock protective gloves for the next operations shift."],
    ["laptop", "laptop", 3, "APPROVED", "Provision laptops for newly onboarded staff."],
    ["gloves", "gloves", 10, "APPROVED", "Replace worn protective gloves in the warehouse."],
    ["rejected", "paper", 5, "REJECTED", "Purchase additional printing paper for the office."],
  ]) {
    const values = {
      organizationId: organization._id,
      departmentId: departments[productKey === "gloves" ? "Warehouse" : "Operations"]._id,
      requestedBy: users.employee._id,
      items: [{ productId: products[productKey]._id, quantity }],
      justification,
      totalAmount: quantity * 1000,
      approvalRole: "PROCUREMENT_MANAGER",
      status,
    };
    if (status === "APPROVED" || status === "REJECTED") values.approvedBy = users.manager._id;
    if (status === "REJECTED") values.rejectedReason = "Demo rejection: request deferred pending budget review.";

    const { document } = await getOrCreate(
      PurchaseRequest,
      { organizationId: organization._id, requestedBy: users.employee._id, justification },
      values,
    );
    requests[key] = document;
  }

  const getOrCreatePurchaseOrder = async (request, offer, poNumber, expectedDeliveryDate) => {
    const existing = await PurchaseOrder.findOne({
      purchaseRequestId: request._id,
      vendorOfferId: offer._id,
      isDeleted: false,
    });
    if (existing) return existing;
    return createPurchaseOrderService({
      purchaseRequestId: request._id,
      vendorOfferId: offer._id,
      expectedDeliveryDate,
      organizationId: organization._id,
      createdBy: users.manager._id,
    }).then(async (order) => {
      order.poNumber = poNumber;
      await order.save();
      return order;
    });
  };

  const orderOne = await getOrCreatePurchaseOrder(
    requests.laptop,
    offers.laptop,
    "DEMO-PO-001",
    new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
  );
  const orderTwo = await getOrCreatePurchaseOrder(
    requests.gloves,
    offers.gloves,
    "DEMO-PO-002",
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  );

  if (orderTwo.status === "CREATED") {
    await acceptPurchaseOrderService({
      id: orderTwo._id,
      organizationId: organization._id,
      vendorId: vendors.bluepeak._id,
    });
    orderTwo.status = "ACCEPTED";
  }
  if (orderTwo.status === "ACCEPTED") {
    await dispatchPurchaseOrderService({
      id: orderTwo._id,
      organizationId: organization._id,
      vendorId: vendors.bluepeak._id,
    });
    orderTwo.status = "DISPATCHED";
  }
  let receipt = await GoodsReceipt.findOne({
    organizationId: organization._id,
    purchaseOrderId: orderTwo._id,
    isDeleted: false,
  });
  if (!receipt && orderTwo.status === "DISPATCHED") {
    receipt = await createGoodsReceiptService({
      organizationId: organization._id,
      purchaseOrderId: orderTwo._id,
      receivedBy: users.warehouse._id,
      receivedItems: [{ productId: products.gloves._id, quantityReceived: 10, quantityDamaged: 1 }],
      notes: "Demo receipt: one damaged pair recorded; usable quantity added to inventory.",
    });
  } else if (receipt) {
    for (const item of receipt.receivedItems) {
      const usableQuantity = item.quantityReceived - item.quantityDamaged;
      if (usableQuantity <= 0) continue;

      const transactionExists = await InventoryTransaction.exists({
        organizationId: organization._id,
        productId: item.productId,
        type: "PURCHASE_RECEIPT",
        referenceId: receipt._id,
        referenceType: "GOODS_RECEIPT",
      });
      if (!transactionExists) {
        await adjustStock({
          organizationId: organization._id,
          productId: item.productId,
          quantity: usableQuantity,
          type: "PURCHASE_RECEIPT",
          performedBy: receipt.receivedBy,
          referenceId: receipt._id,
          referenceType: "GOODS_RECEIPT",
        });
      }
    }

    if (orderTwo.status === "DISPATCHED") {
      orderTwo.status = "RECEIVED";
      orderTwo.receivedAt = receipt.receivedAt || new Date();
      await orderTwo.save();
    }
  }
  if (!receipt) {
    throw new Error("Expected demo goods receipt was not found or created.");
  }

  if (!await Inventory.findOne({ organizationId: organization._id, productId: products.laptop._id })) {
    await adjustStock({
      organizationId: organization._id,
      productId: products.laptop._id,
      quantity: 3,
      type: "MANUAL_ADJUSTMENT",
      referenceType: "MANUAL_ADJUSTMENT",
      performedBy: users.warehouse._id,
      reason: "Demo opening stock balance.",
    });
  }
  await getOrCreate(
    Inventory,
    { organizationId: organization._id, productId: products.paper._id },
    { organizationId: organization._id, productId: products.paper._id, quantity: 0 },
  );

  for (const [action, entity, entityId, role, performedBy, description] of [
    ["DEMO_REQUEST_APPROVED", "PurchaseRequest", requests.laptop._id, "PROCUREMENT_MANAGER", users.manager._id, "Demo purchase request approved."],
    ["DEMO_ORDER_CREATED", "PurchaseOrder", orderOne._id, "PROCUREMENT_MANAGER", users.manager._id, "Demo purchase order created from an approved vendor offer."],
    ["DEMO_GOODS_RECEIVED", "GoodsReceipt", receipt._id, "WAREHOUSE_STAFF", users.warehouse._id, "Demo goods receipt saved; usable stock added to inventory."],
  ]) {
    await getOrCreate(
      AuditLog,
      { organizationId: organization._id, action, entityId },
      { organizationId: organization._id, action, entity, entityId, performedBy, performedByRole: role, description },
    );
  }

  const counts = {};
  for (const [name, Model] of [
    ["users", User], ["departments", Department], ["categories", Category], ["units", Unit],
    ["approvalRules", ApprovalRule], ["vendors", Vendor], ["products", Product],
    ["vendorOffers", VendorOffer], ["purchaseRequests", PurchaseRequest],
    ["purchaseOrders", PurchaseOrder], ["goodsReceipts", GoodsReceipt],
    ["inventory", Inventory],     ["inventoryTransactions", InventoryTransaction],
    ["auditLogs", AuditLog],
  ]) {
    counts[name] = await Model.countDocuments({ organizationId: organization._id });
  }

  console.log(`Demo organization: ${organization.name} (${organization.email})`);
  console.log(JSON.stringify(counts, null, 2));
  console.log("Demo accounts share one password.");
  for (const definition of ACCOUNT_DEFINITIONS) {
    console.log(`${definition.role}: ${definition.email}`);
  }
  if (adminPasswordCreated) {
    console.log(`Demo account password: ${password}`);
  } else if (process.env.DEMO_SEED_PASSWORD) {
    console.log("DEMO_SEED_PASSWORD was used for the demo accounts.");
  } else {
    console.log("Existing demo account passwords were not changed. Set DEMO_SEED_PASSWORD to use a known password for any newly created accounts.");
  }
};

try {
  await main();
} catch (error) {
  console.error("Demo data seeding failed:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
