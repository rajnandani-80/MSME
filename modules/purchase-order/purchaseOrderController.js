import {
  createPurchaseOrderService,
  getPurchaseOrdersService,
  acceptPurchaseOrderService,
  dispatchPurchaseOrderService,
  receivePurchaseOrderService,
  closePurchaseOrderService,
} from "./purchaseOrderService.js";

export const createPurchaseOrder = async (req, res) => {
  try {
    const purchaseOrder = await createPurchaseOrderService({
      purchaseRequestId: req.body.purchaseRequestId,
      vendorOfferId: req.body.vendorOfferId,
      expectedDeliveryDate: req.body.expectedDeliveryDate,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Purchase order created successfully.",
      data: purchaseOrder,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};



export const getPurchaseOrders = async (req, res) => {
  try {
    const purchaseOrders =
      await getPurchaseOrdersService({
        organizationId:
          req.user.organizationId,
         user: req.user,
      });

    return res.status(200).json({
      success: true,
      data: purchaseOrders,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,

    });
  }
};



export const acceptPurchaseOrder = async (req, res) => {
  try {
     const purchaseOrder =
      await acceptPurchaseOrderService({
        id: req.params.id,
        organizationId:
          req.user.organizationId,
        vendorId:
          req.user.vendorId,

      });

    return res.status(200).json({
      success: true,
      message:
        "Purchase order accepted successfully.",
      data: purchaseOrder,

    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};



export const dispatchPurchaseOrder = async (req, res) => {

  try {

    const purchaseOrder =
      await dispatchPurchaseOrderService({

        id: req.params.id,

        organizationId:
          req.user.organizationId,

        vendorId:
          req.user.vendorId,

      });

    return res.status(200).json({

      success: true,

      message:
        "Purchase order dispatched successfully.",

      data: purchaseOrder,

    });

  } catch (error) {

    return res.status(400).json({

      success: false,

      message: error.message,

    });

  }
};


export const receivePurchaseOrder = async (req, res) => {

  try {

    const purchaseOrder =
      await receivePurchaseOrderService({

        id: req.params.id,

        organizationId:
          req.user.organizationId,

      });

    return res.status(200).json({

      success: true,

      message:
        "Purchase order marked as received.",

      data: purchaseOrder,

    });

  } catch (error) {

    return res.status(400).json({

      success: false,

      message: error.message,

    });

  }
};




export const closePurchaseOrder = async (req, res) => {
  try {
    const purchaseOrder = await closePurchaseOrderService({
      id: req.params.id,
      organizationId: req.user.organizationId,
    });

    return res.status(200).json({
      success: true,
      message: "Purchase order closed successfully.",
      data: purchaseOrder,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};