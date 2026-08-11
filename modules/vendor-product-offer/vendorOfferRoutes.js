import express from "express";
const vendorOfferRoutes = express.Router();

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
  createVendorOffer,
  getVendorOffers,
  approveVendorOffer,
  updateVendorOffer,
} from "./vendorOfferController.js";

import {
  createVendorOfferValidation,
  updateVendorOfferValidation,
  approveVendorOfferValidation,
} from "./vendorOfferValidation.js";


vendorOfferRoutes.use(authenticate);

vendorOfferRoutes.post(
  "/",
  authorize("VENDOR"),
  validate(createVendorOfferValidation),
  createVendorOffer
);

vendorOfferRoutes.get(
  "/",
  authorize(
    "ORGANIZATION_ADMIN",
    "PROCUREMENT_MANAGER"
  ),
  getVendorOffers
);

vendorOfferRoutes.patch(
  "/:id/approve",
  authorize("ORGANIZATION_ADMIN"),
  validate(approveVendorOfferValidation),
  approveVendorOffer
);

vendorOfferRoutes.patch(
  "/:id",
  authorize("VENDOR"),
  validate(updateVendorOfferValidation),
  updateVendorOffer
);

export default vendorOfferRoutes;