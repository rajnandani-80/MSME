import express from "express";
const categoryRoutes = express.Router();

import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} from "./categoryController.js";

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
  createCategoryValidation,
  updateCategoryValidation,
} from "./categoryValidation.js";



categoryRoutes.use(authenticate);

// Create Category
categoryRoutes.post(
  "/",
  authorize("ORGANIZATION_ADMIN"),
  validate(createCategoryValidation),
  createCategory
);

// Get Categories
categoryRoutes.get(
  "/",
  authorize(
    "ORGANIZATION_ADMIN",
    "EMPLOYEE",
    "PROCUREMENT_MANAGER",
    "WAREHOUSE_STAFF",
    "FINANCE"
  ),
  getCategories
);

// Update Category
categoryRoutes.patch(
  "/:id",
  authorize("ORGANIZATION_ADMIN"),
  validate(updateCategoryValidation),
  updateCategory
);

// Delete Category
categoryRoutes.delete(
  "/:id",
  authorize("ORGANIZATION_ADMIN"),
  deleteCategory
);

export default categoryRoutes;