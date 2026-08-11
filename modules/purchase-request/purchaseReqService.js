import PurchaseRequest from "./purchaseReqModel.js";
import Product from "../product/productModel.js";
import ApprovalRule from "../approval-rule/approvalRuleModel.js";

export const createPurchaseRequestService = async ({
  organizationId,
  departmentId,
  requestedBy,
  items,
  justification,
}) => {
  let totalAmount = 0;

  for (const item of items) {
    const product = await Product.findOne({
      _id: item.productId,
      organizationId,
      isDeleted: false,
    });

    if (!product) {
      throw new Error("Product not found.");
    }

    // later Vendor Offer se calculate hoga
    totalAmount += item.quantity * 1000;
  }

  const rule = await ApprovalRule.findOne({
    organizationId,
  });
  console.log(organizationId);

  if (!rule) {
    throw new Error("Approval rule not configured.");
  }

  return await PurchaseRequest.create({
    organizationId,
    departmentId,
    requestedBy,
    items,
    justification,
    totalAmount,
    approvalRole: rule.approverRole,
  });
};



export const getPurchaseRequestsService = async (
  organizationId,
  user
) => {

  const filter = {
    organizationId,
    isDeleted: false,
  };

  if (user.role === "EMPLOYEE") {

    filter.requestedBy = user.id;

  }

  return PurchaseRequest.find(filter)
    .populate("requestedBy", "name")
    .populate("departmentId", "name")
    .populate("items.productId", "name");
};



export const approvePurchaseRequestService =
async (
  id,
  organizationId,
  userId
) => {

  const request =
    await PurchaseRequest.findOne({
      _id: id,
      organizationId,
      isDeleted: false,
    });

  if (!request) {
    throw new Error(
      "Purchase request not found."
    );

  }

  request.status = "APPROVED";
  request.approvedBy = userId;
  await request.save();

  return request;
};



export const rejectPurchaseRequestService =
async (
  id,
  organizationId,
  userId,
  reason
) => {

  const request =
    await PurchaseRequest.findOne({
      _id: id,
      organizationId,
      isDeleted: false,
    });

  if (!request) {
    throw new Error(
      "Purchase request not found."
    );

  }

  request.status = "REJECTED";
  request.approvedBy = userId;
  request.rejectedReason = reason;
  await request.save();

  return request;
};




