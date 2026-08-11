import express from "express";
const productRoutes = express.Router();

import {
  createProduct,
  getProducts,
  updateProduct,
} from "./productController.js";

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
  createProductValidation,
  updateProductValidation,
} from "./productValidation.js";



productRoutes.use(authenticate);

productRoutes.post(
  "/",
  authorize("ORGANIZATION_ADMIN"),
  validate(createProductValidation),
  createProduct
);

productRoutes.get(
  "/",
  authorize(
    "ORGANIZATION_ADMIN",
    "EMPLOYEE",
    "PROCUREMENT_MANAGER",
    "WAREHOUSE_STAFF",
    "FINANCE"
  ),
  getProducts
);

productRoutes.patch(
  "/:id",
  authorize("ORGANIZATION_ADMIN"),
  validate(updateProductValidation),
  updateProduct
);


export default productRoutes;