import express from "express";
const departmentRoutes = express.Router();

import {
  createDepartment,
  deleteDepartment,
  getDepartments,
  updateDepartment,
} from "./departmentController.js";

import {
  createDepartmentValidation,
  updateDepartmentValidation,
} from "./departmentValidation.js";

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

// Apply authentication middleware to all routes
departmentRoutes.use(authenticate);


// Create Department
departmentRoutes.post("/", authorize("ORGANIZATION_ADMIN"), validate(createDepartmentValidation), createDepartment);

// Get Departments
departmentRoutes.get(
  "/",
  authorize(
    "ORGANIZATION_ADMIN",
    "EMPLOYEE",
    "PROCUREMENT_MANAGER",
    "WAREHOUSE_STAFF",
    "FINANCE",
  ),
  getDepartments,
);

// Update Department
departmentRoutes.patch(
  "/:id",
  authorize("ORGANIZATION_ADMIN"),
  validate(updateDepartmentValidation),
  updateDepartment,
);

// Delete Department
departmentRoutes.delete(
  "/:id",
  authorize("ORGANIZATION_ADMIN"),
  deleteDepartment,
);

export default departmentRoutes;
