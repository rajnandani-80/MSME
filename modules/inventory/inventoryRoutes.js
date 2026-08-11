import express from "express";

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
  getInventory,
  getInventoryByProduct,
  manualAdjustStock,
  getInventoryTransactions,
} from "./inventoryController.js";

import { manualAdjustmentValidation } from "./inventoryValidation.js";

const inventoryRoutes = express.Router();


inventoryRoutes.use(authenticate);

inventoryRoutes.get(
  "/",
  authorize("WAREHOUSE_STAFF", "ORGANIZATION_ADMIN"),
  getInventory,
);


inventoryRoutes.get(
  "/transactions",
  authorize("WAREHOUSE_STAFF", "ORGANIZATION_ADMIN"),
  getInventoryTransactions,
);


inventoryRoutes.get(
  "/:productId",
  authorize("WAREHOUSE_STAFF", "ORGANIZATION_ADMIN"),
  getInventoryByProduct,
);


inventoryRoutes.patch(
  "/:productId/adjust",
  authorize("WAREHOUSE_STAFF"),
  validate(manualAdjustmentValidation),
  manualAdjustStock,
);

export default inventoryRoutes;
