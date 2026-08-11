import express from "express";
const unitRoutes = express.Router();

import {
  createUnit,
  getUnits,
  updateUnit,
  deleteUnit,
} from "./unitController.js";

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
  createUnitValidation,
  updateUnitValidation,
} from "./unitValidation.js";



unitRoutes.use(authenticate);

// Create Unit
unitRoutes.post(
  "/",
  authorize("ORGANIZATION_ADMIN"),
  validate(createUnitValidation),
  createUnit
);

// Get Units
unitRoutes.get(
  "/",
  authorize(
    "ORGANIZATION_ADMIN",
    "EMPLOYEE",
    "PROCUREMENT_MANAGER",
    "WAREHOUSE_STAFF",
    "FINANCE"
  ),
  getUnits
);

// Update Unit
unitRoutes.patch(
  "/:id",
  authorize("ORGANIZATION_ADMIN"),
  validate(updateUnitValidation),
  updateUnit
);

// Delete Unit
unitRoutes.delete(
  "/:id",
  authorize("ORGANIZATION_ADMIN"),
  deleteUnit
);

export default unitRoutes;