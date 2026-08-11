import express from "express";
const approvalRuleRoutes = express.Router();

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
  createApprovalRule,
  getApprovalRules,
  updateApprovalRule,
  deleteApprovalRule,
} from "./approvalRuleController.js";

import {
  createApprovalRuleValidation,
} from "./approvalRuleValidation.js";



approvalRuleRoutes.use(authenticate);

approvalRuleRoutes.get(
  "/",
  authorize(
    "ORGANIZATION_ADMIN",
    "PROCUREMENT_MANAGER",
    "FINANCE"
  ),
  getApprovalRules
);

approvalRuleRoutes.post(
  "/",
  authorize("ORGANIZATION_ADMIN"),
  validate(createApprovalRuleValidation),
  createApprovalRule
);

approvalRuleRoutes.patch(
  "/:id",
  authorize("ORGANIZATION_ADMIN"),
  updateApprovalRule
);

approvalRuleRoutes.delete(
  "/:id",
  authorize("ORGANIZATION_ADMIN"),
  deleteApprovalRule
);

export default approvalRuleRoutes;