import PurchaseOrder from "./purchaseOrderModel.js";
import PurchaseRequest from "../purchase-request/purchaseReqModel.js";
import VendorOffer from "../vendor-product-offer/vendorOfferModel.js";
import Vendor from "../vendor/vendorModel.js";

const generatePONumber = async () => {
  const timestamp = Date.now();

  return `PO-${timestamp}`;
};


export const createPurchaseOrderService = async ({
  purchaseRequestId,
  vendorOfferId,
  expectedDeliveryDate,
  organizationId,
  createdBy,
}) => {

  // 1. Find Purchase Request
  const purchaseRequest = await PurchaseRequest.findOne({
    _id: purchaseRequestId,
    organizationId,
    isDeleted: false,
  });

  if (!purchaseRequest) {
    throw new Error("Purchase request not found.");
  }

  // 2. PR must be approved
  if (purchaseRequest.status !== "APPROVED") {
    throw new Error(
      "Purchase request must be approved before creating PO."
    );
  }

  // 3. Find Vendor Offer
  const vendorOffer = await VendorOffer.findOne({
    _id: vendorOfferId,
    organizationId,
    isDeleted: false,
  });

  if (!vendorOffer) {
    throw new Error("Vendor offer not found.");
  }

  // 4. Offer must be approved
  if (vendorOffer.status !== "APPROVED") {
    throw new Error(
      "Vendor offer must be approved before creating PO."
    );
  }

  // 5. Check vendor
  const vendor = await Vendor.findOne({
    _id: vendorOffer.vendorId,
    organizationId,
    isDeleted: false,
  });

  if (!vendor) {
    throw new Error("Vendor not found.");
  }

  // 6. Prevent duplicate PO for same PR + vendor offer
  const existingPO = await PurchaseOrder.findOne({
    purchaseRequestId,
    vendorOfferId,
    isDeleted: false,
  });

  if (existingPO) {
    throw new Error(
      "Purchase order already exists for this request and offer."
    );
  }

  // 7. Create PO items
  const items = purchaseRequest.items.map((item) => {

    // The selected offer is against one product.
    if (
      item.productId.toString() !==
      vendorOffer.productId.toString()
    ) {
      throw new Error(
        "Vendor offer product does not match purchase request."
      );
    }

    const totalPrice =
      item.quantity * vendorOffer.price;

    return {
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: vendorOffer.price,
      totalPrice,
    };
  });

  // 8. Calculate total
  const totalAmount = items.reduce(
    (sum, item) => sum + item.totalPrice,
    0
  );

  // 9. Generate PO number
  const poNumber = await generatePONumber();

  // 10. Create PO
  const purchaseOrder = await PurchaseOrder.create({
    organizationId,

    purchaseRequestId,

    vendorId: vendorOffer.vendorId,

    vendorOfferId,

    poNumber,

    items,

    totalAmount,

    expectedDeliveryDate,

    status: "CREATED",

    createdBy,
  });

  return purchaseOrder;
};


export const getPurchaseOrdersService = async ({
  organizationId,
  user,
}) => {

  const filter = {
    organizationId,
    isDeleted: false,
  };

  // Vendor sees only their POs
  if (user.role === "VENDOR") {

    filter.vendorId = user.vendorId;

  }

  return PurchaseOrder.find(filter)
    .populate(
      "vendorId",
      "companyName"
    )
    .populate(
      "purchaseRequestId",
      "justification status"
    )
    .populate(
      "vendorOfferId",
      "price currency moq leadTimeDays"
    )
    .populate(
      "items.productId",
      "name sku"
    )
    .sort({
      createdAt: -1,
    });
};


export const acceptPurchaseOrderService = async ({
  id,
  organizationId,
  vendorId,
}) => {

  const purchaseOrder =
    await PurchaseOrder.findOne({
      _id: id,
      organizationId,
      vendorId,
      isDeleted: false,
    });

  if (!purchaseOrder) {
    throw new Error("Purchase order not found.");
  }

  if (purchaseOrder.status !== "CREATED") {
    throw new Error(
      "Only a CREATED purchase order can be accepted."
    );
  }

  purchaseOrder.status = "ACCEPTED";

  purchaseOrder.acceptedAt = new Date();

  await purchaseOrder.save();

  return purchaseOrder;
};


export const dispatchPurchaseOrderService = async ({
  id,
  organizationId,
  vendorId,
}) => {
  const purchaseOrder = await PurchaseOrder.findOne({
    _id: id,
    organizationId,
    vendorId,
    isDeleted: false,
  });

  if (!purchaseOrder) {
    throw new Error("Purchase order not found.");
  }

  // Only an accepted PO can be dispatched
  if (purchaseOrder.status !== "ACCEPTED") {
    throw new Error(
      "Purchase order must be accepted before dispatch."
    );
  }

  purchaseOrder.status = "DISPATCHED";
  purchaseOrder.dispatchedAt = new Date();

  await purchaseOrder.save();

  return purchaseOrder;
};


export const receivePurchaseOrderService = async ({
  id,
  organizationId,
}) => {

  const purchaseOrder =
    await PurchaseOrder.findOne({
      _id: id,
      organizationId,
      isDeleted: false,
    });

  if (!purchaseOrder) {
    throw new Error("Purchase order not found.");
  }

  if (purchaseOrder.status !== "DISPATCHED") {
    throw new Error(
      "PO must be dispatched before it can be received."
    );
  }

  purchaseOrder.status = "RECEIVED";

  purchaseOrder.receivedAt = new Date();

  await purchaseOrder.save();

  return purchaseOrder;
};


export const closePurchaseOrderService = async ({
  id,
  organizationId,
}) => {

  const purchaseOrder =
    await PurchaseOrder.findOne({
      _id: id,
      organizationId,
      isDeleted: false,
    });

  if (!purchaseOrder) {
    throw new Error("Purchase order not found.");
  }

  if (purchaseOrder.status !== "RECEIVED") {
    throw new Error(
      "Only a RECEIVED PO can be closed."
    );
  }

  purchaseOrder.status = "CLOSED";

  purchaseOrder.closedAt = new Date();

  await purchaseOrder.save();

  return purchaseOrder;
};