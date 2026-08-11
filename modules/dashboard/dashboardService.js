import User from "../user/userModel.js";
import Vendor from "../vendor/vendorModel.js";
import Product from "../product/productModel.js";
import PurchaseRequest from "../purchase-request/purchaseReqModel.js";
import PurchaseOrder from "../purchase-order/purchaseOrderModel.js";
import Inventory from "../inventory/inventoryModel.js";
import VendorOffer from "../vendor-product-offer/vendorOfferModel.js";


// =====================================================
// ORGANIZATION ADMIN DASHBOARD
// =====================================================

const getOrganizationAdminDashboard =
  async (organizationId) => {

    const [
      totalUsers,
      activeUsers,
      totalVendors,
      activeVendors,
      totalProducts,
      pendingPurchaseRequests,
      activePurchaseOrders,
      lowStockProducts,
      pendingVendorOffers,
    ] = await Promise.all([

      // Total internal users
      User.countDocuments({
        organizationId,
        isDeleted: false,
        role: {
          $ne: "VENDOR",
        },
      }),

      // Active internal users
      User.countDocuments({
        organizationId,
        isDeleted: false,
        role: {
          $ne: "VENDOR",
        },
        accountStatus: "ACTIVE",
      }),

      // Total vendors
      Vendor.countDocuments({
        organizationId,
        isDeleted: false,
      }),

      // Active vendors
      Vendor.countDocuments({
        organizationId,
        isDeleted: false,
        status: "ACTIVE",
      }),

      // Products
      Product.countDocuments({
        organizationId,
        isDeleted: false,
      }),

      // Pending PRs
      PurchaseRequest.countDocuments({
        organizationId,
        isDeleted: false,
        status: "PENDING",
      }),

      // Active POs
      PurchaseOrder.countDocuments({
        organizationId,
        isDeleted: false,
        status: {
          $in: [
            "CREATED",
            "ACCEPTED",
            "DISPATCHED",
            "RECEIVED",
          ],
        },
      }),

      // Low stock
      Inventory.countDocuments({
        organizationId,
        quantity: {
          $lte: 5,
        },
      }),

      // Vendor offers waiting for approval
      VendorOffer.countDocuments({
        organizationId,
        status: "PENDING_APPROVAL",
      }),
    ]);


    return {
      totalUsers,
      activeUsers,

      totalVendors,
      activeVendors,

      totalProducts,

      pendingPurchaseRequests,

      activePurchaseOrders,

      lowStockProducts,

      pendingVendorOffers,
    };
  };


// =====================================================
// PROCUREMENT MANAGER DASHBOARD
// =====================================================

const getProcurementManagerDashboard =
  async (organizationId) => {

    const [
      pendingRequests,
      activePOs,
      vendorsAwaitingApproval,
      totalProducts,
      lowStockProducts,
    ] = await Promise.all([

      // Requests waiting for PM
      PurchaseRequest.countDocuments({
        organizationId,
        isDeleted: false,
        status: "PENDING",
      }),

      // Active purchase orders
      PurchaseOrder.countDocuments({
        organizationId,
        isDeleted: false,
        status: {
          $in: [
            "CREATED",
            "ACCEPTED",
            "DISPATCHED",
          ],
        },
      }),

      // Vendor offers awaiting approval
      VendorOffer.countDocuments({
        organizationId,
        status: "PENDING_APPROVAL",
      }),

      // Products
      Product.countDocuments({
        organizationId,
        isDeleted: false,
      }),

      // Low stock
      Inventory.countDocuments({
        organizationId,
        quantity: {
          $lte: 5,
        },
      }),
    ]);


    return {
      pendingRequests,
      activePOs,
      vendorsAwaitingApproval,
      totalProducts,
      lowStockProducts,
    };
  };


// =====================================================
// EMPLOYEE DASHBOARD
// =====================================================

const getEmployeeDashboard =
  async (
    organizationId,
    userId
  ) => {

    const [
      myPendingRequests,
      myApprovedRequests,
      myRejectedRequests,
      myTotalRequests,
    ] = await Promise.all([

      PurchaseRequest.countDocuments({
        organizationId,
        createdBy: userId,
        status: "PENDING",
      }),

      PurchaseRequest.countDocuments({
        organizationId,
        createdBy: userId,
        status: "APPROVED",
      }),

      PurchaseRequest.countDocuments({
        organizationId,
        createdBy: userId,
        status: "REJECTED",
      }),

      PurchaseRequest.countDocuments({
        organizationId,
        createdBy: userId,
      }),
    ]);


    return {
      myTotalRequests,
      myPendingRequests,
      myApprovedRequests,
      myRejectedRequests,
    };
  };


// =====================================================
// WAREHOUSE STAFF DASHBOARD
// =====================================================

const getWarehouseDashboard =
  async (organizationId) => {

    const [
      pendingReceipts,
      dispatchedPOs,
      lowStockProducts,
      totalStockItems,
    ] = await Promise.all([

      // POs waiting for goods receipt
      PurchaseOrder.countDocuments({
        organizationId,
        isDeleted: false,
        status: "DISPATCHED",
      }),

      // Dispatched POs
      PurchaseOrder.countDocuments({
        organizationId,
        isDeleted: false,
        status: "DISPATCHED",
      }),

      // Low stock
      Inventory.countDocuments({
        organizationId,
        quantity: {
          $lte: 5,
        },
      }),

      // Inventory records
      Inventory.countDocuments({
        organizationId,
      }),
    ]);


    return {
      pendingReceipts,
      dispatchedPOs,
      lowStockProducts,
      totalStockItems,
    };
  };


// =====================================================
// FINANCE DASHBOARD
// =====================================================

const getFinanceDashboard =
  async (organizationId) => {

    const [
      totalPurchaseRequests,
      approvedPurchaseRequests,
      activePurchaseOrders,
    ] = await Promise.all([

      PurchaseRequest.countDocuments({
        organizationId,
        isDeleted: false,
      }),

      PurchaseRequest.countDocuments({
        organizationId,
        isDeleted: false,
        status: "APPROVED",
      }),

      PurchaseOrder.countDocuments({
        organizationId,
        isDeleted: false,
        status: {
          $in: [
            "CREATED",
            "ACCEPTED",
            "DISPATCHED",
            "RECEIVED",
          ],
        },
      }),
    ]);


    return {
      totalPurchaseRequests,
      approvedPurchaseRequests,
      activePurchaseOrders,
    };
  };


// =====================================================
// VENDOR DASHBOARD
// =====================================================

const getVendorDashboard =
  async (
    organizationId,
    userId
  ) => {

    const [
      pendingOffers,
      approvedOffers,
      activeOffers,
      acceptedPOs,
      dispatchedPOs,
    ] = await Promise.all([

      VendorOffer.countDocuments({
        organizationId,
        vendorId: userId,
        status: "PENDING_APPROVAL",
      }),

      VendorOffer.countDocuments({
        organizationId,
        vendorId: userId,
        status: "APPROVED",
      }),

      VendorOffer.countDocuments({
        organizationId,
        vendorId: userId,
        status: {
          $in: [
            "APPROVED",
          ],
        },
      }),

      PurchaseOrder.countDocuments({
        organizationId,
        vendorId: userId,
        status: "ACCEPTED",
      }),

      PurchaseOrder.countDocuments({
        organizationId,
        vendorId: userId,
        status: "DISPATCHED",
      }),
    ]);


    return {
      pendingOffers,
      approvedOffers,
      activeOffers,
      acceptedPOs,
      dispatchedPOs,
    };
  };


// =====================================================
// MAIN DASHBOARD SERVICE
// =====================================================

export const getDashboardSummaryService =
  async ({
    organizationId,
    userId,
    role,
  }) => {

    switch (role) {

      case "ORGANIZATION_ADMIN":

        return await getOrganizationAdminDashboard(
          organizationId
        );


      case "PROCUREMENT_MANAGER":

        return await getProcurementManagerDashboard(
          organizationId
        );


      case "EMPLOYEE":

        return await getEmployeeDashboard(
          organizationId,
          userId
        );


      case "WAREHOUSE_STAFF":

        return await getWarehouseDashboard(
          organizationId
        );


      case "FINANCE":

        return await getFinanceDashboard(
          organizationId
        );


      case "VENDOR":

        return await getVendorDashboard(
          organizationId,
          userId
        );


      case "SUPER_ADMIN":

        // SUPER_ADMIN organization-level dashboard
        // should normally be handled separately.

        return {
          message:
            "Super Admin dashboard can be handled through the super-admin module.",
        };


      default:

        throw new Error(
          "Invalid user role."
        );
    }
  };