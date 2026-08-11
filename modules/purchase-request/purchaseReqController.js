import {
  createPurchaseRequestService,
  getPurchaseRequestsService,
  approvePurchaseRequestService,
  rejectPurchaseRequestService,
} from "./purchaseReqService.js";

export const createPurchaseRequest = async (req, res) => {
  try {
    const purchaseRequest = await createPurchaseRequestService({
      organizationId: req.user.organizationId,
      departmentId: req.body.departmentId,
      requestedBy: req.user.id,
      items: req.body.items,
      justification: req.body.justification,
    });

    return res.status(201).json({
      success: true,
      message: "Purchase request created successfully.",
      data: purchaseRequest,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPurchaseRequests = async (req, res) => {
  try {
    const purchaseRequests = await getPurchaseRequestsService(
      req.user.organizationId,
      req.user
    );

    return res.status(200).json({
      success: true,
      data: purchaseRequests,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const approvePurchaseRequest = async (req, res) => {
  try {
    const purchaseRequest = await approvePurchaseRequestService(
      req.params.id,
      req.user.organizationId,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Purchase request approved successfully.",
      data: purchaseRequest,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const rejectPurchaseRequest = async (req, res) => {
  try {
    const purchaseRequest = await rejectPurchaseRequestService(
      req.params.id,
      req.user.organizationId,
      req.user.id,
      req.body.reason
    );

    return res.status(200).json({
      success: true,
      message: "Purchase request rejected successfully.",
      data: purchaseRequest,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};