import express from "express";
const vendorRoutes = express.Router();

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
    createVendorValidation,
    updateVendorProfileValidation,
    updateVendorStatusValidation,
} from "./vendorValidation.js";

import {
    createVendor,
    getVendors,
    getVendorById,
    updateVendorProfile,
    updateVendorStatus,
} from "./vendorController.js";


vendorRoutes.use(authenticate);

vendorRoutes.post(
  "/",
  authorize("ORGANIZATION_ADMIN"),
  validate(createVendorValidation),
  createVendor
);

vendorRoutes.get(
  "/",
  authorize(
    "ORGANIZATION_ADMIN",
    "PROCUREMENT_MANAGER"
  ),
  getVendors
);

vendorRoutes.get(
  "/:id",
  authorize(
    "ORGANIZATION_ADMIN",
    "PROCUREMENT_MANAGER",
    "VENDOR"
  ),
  getVendorById
);

vendorRoutes.patch(
  "/:id/status",
  authorize("ORGANIZATION_ADMIN"),
  validate(updateVendorStatusValidation),
  updateVendorStatus
);

vendorRoutes.patch(
  "/:id",
  authorize("VENDOR"),
  validate(updateVendorProfileValidation),
  updateVendorProfile
);

export default vendorRoutes;