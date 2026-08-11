import express from "express";
const superAdminRoutes = express.Router();

import { authenticate, authorize } from "../../middleware/authMiddleware.js";

import {
  createOrganization,
  getAllOrganization,
  getOrganizationAnalytics,
  getOrganizationById,
  deleteOrganization,
  createOrganizationAdmin,
} from "./superAdminController.js";


// Create Organization
superAdminRoutes.post(
    "/",
    authenticate, 
    authorize("SUPER_ADMIN"), 
    createOrganization
);

// Get all organization
superAdminRoutes.get(
    "/", 
    authenticate, 
    authorize("SUPER_ADMIN"), 
    getAllOrganization
);

// Organizations Analytics
superAdminRoutes.get(
  "/analytics",
    authenticate,
    authorize("SUPER_ADMIN"),
    getOrganizationAnalytics
)

// Get organization by Id
superAdminRoutes.get(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  getOrganizationById,
);

// Delete organization
superAdminRoutes.delete(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  deleteOrganization,
);

// Create organization Admin
superAdminRoutes.post(
  "/:id/admin",
  authenticate,
  authorize("SUPER_ADMIN"),
  createOrganizationAdmin,
);



export default superAdminRoutes;
