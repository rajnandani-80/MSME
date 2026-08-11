import express from "express";

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
  createPurchaseOrder,
  getPurchaseOrders,
  acceptPurchaseOrder,
  dispatchPurchaseOrder,
  receivePurchaseOrder,
  closePurchaseOrder,
} from "./purchaseOrderController.js";

import {
  createPurchaseOrderValidation,
} from "./purchaseOrderValidation.js";

const purchaseOrderRoutes = express.Router();

purchaseOrderRoutes.use(authenticate);


purchaseOrderRoutes.post(
  "/",
  authorize("PROCUREMENT_MANAGER"),
  validate(createPurchaseOrderValidation),
  createPurchaseOrder
);

purchaseOrderRoutes.get(
  "/",
  authorize(
    "PROCUREMENT_MANAGER",
    "VENDOR",
    "WAREHOUSE_STAFF"
  ),
  getPurchaseOrders
);

purchaseOrderRoutes.patch(
  "/:id/accept",
  authorize("VENDOR"),
  acceptPurchaseOrder
);

purchaseOrderRoutes.patch(
  "/:id/dispatch",
  authorize("VENDOR"),
  dispatchPurchaseOrder
);

purchaseOrderRoutes.patch(
  "/:id/receive",
  authorize("WAREHOUSE_STAFF"),
  receivePurchaseOrder
);

purchaseOrderRoutes.patch(
  "/:id/close",
  authorize(
    "PROCUREMENT_MANAGER"
  ),
  closePurchaseOrder
);

export default purchaseOrderRoutes;
