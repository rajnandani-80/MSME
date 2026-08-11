import User from "./userModel.js";
import Department from "../department/departmentModel.js";
import { createInviteService } from "../invite/inviteService.js";

export const getUsersService = async (organizationId, role) => {
  const filter = {
    organizationId,
    isDeleted: false,
  };

  if (role) {
    filter.role = role;
  }

  return await User.find(filter)
    .populate("departmentId", "name")
    .select("-password -refreshToken");
};

export const inviteUserService = async ({
  name,
  email,
  role,
  departmentId,
  organizationId,
  createdBy,
}) => {
   const department = await Department.findOne({
    _id: departmentId,
    organizationId,
    isDeleted: false,
  });

  if (!department) {
    throw new Error("Department not found.");
  }

  return await createInviteService({
    name,
    email,
    role,
    departmentId,
    organizationId,
    createdBy,
  });
};

export const updateUserRoleService = async (id, organizationId, role) => {
  const user = await User.findOne({
    _id: id,
    organizationId,
  });

  if (!user) {
    throw new Error("User not found.");
  }

  user.role = role;

  await user.save();

  return user;
};

export const updateUserStatusService = async (
  id,
  organizationId,
  accountStatus,
) => {
  const user = await User.findOne({
    _id: id,
    organizationId,
  });

  if (!user) {
    throw new Error("User not found.");
  }

  console.log("Updating user status:", { id, organizationId, accountStatus });
  user.accountStatus = accountStatus;

  await user.save();

  return user;
};
