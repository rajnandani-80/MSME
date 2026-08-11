import express from "express";
const userRoutes = express.Router();

import {
  getUsers,
  inviteUser,
  updateUserRole,
  updateUserStatus,
} from "./userController.js";

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
  inviteUserValidation,
  updateRoleValidation,
  updateStatusValidation,
} from "./userValidation.js";



userRoutes.use(authenticate);
userRoutes.use(authorize("ORGANIZATION_ADMIN"));

userRoutes.get("/", getUsers);

userRoutes.post(
  "/invite",
  validate(inviteUserValidation),
  inviteUser
);

userRoutes.patch(
  "/:id/role",
  validate(updateRoleValidation),
  updateUserRole
);

userRoutes.patch(
  "/:id/status",
  validate(updateStatusValidation),
  updateUserStatus
);

export default userRoutes;