import express from "express";
const orgRoutes = express.Router();

import { authenticate, authorize } from "../../middleware/authMiddleware.js";

import {
  getOrganizationById,
  updateOrganization,
} from "./organizationController.js";


// Get organization
orgRoutes.get(
  "/:id",
  authenticate,
  authorize("ORGANIZATION_ADMIN"),
  getOrganizationById,
);

// Update organization
orgRoutes.patch(
  "/:id/settings",
  authenticate,
  authorize("ORGANIZATION_ADMIN"),
  updateOrganization,
);


export default orgRoutes;
