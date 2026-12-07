import express from "express";

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
  createGoodsReceipt,
  getGoodsReceiptByPO,
} from "./goodReceiptController.js";

import {
  createGoodsReceiptValidation,
} from "./goodReceiptValidation.js";

const goodReceiptRoutes = express.Router();

goodReceiptRoutes.use(authenticate);


goodReceiptRoutes.post(
  "/",
  authorize("WAREHOUSE_STAFF"),
  validate(createGoodsReceiptValidation),
  createGoodsReceipt
);


goodReceiptRoutes.get(
  "/:poId",
  authorize(
    "WAREHOUSE_STAFF",
    "PROCUREMENT_MANAGER"
  ),
  getGoodsReceiptByPO
);

export default goodReceiptRoutes;