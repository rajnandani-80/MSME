import {
  getUsersService,
  inviteUserService,
  updateUserRoleService,
  updateUserStatusService,
} from "./userService.js";

export const getUsers = async (req, res) => {
  try {

    const users = await getUsersService(
      req.user.organizationId,
      req.query.role
    );


    return res.status(200).json({
      success: true,
      users,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

export const inviteUser = async (req, res) => {
  try {
      const invite = await inviteUserService({
      ...req.body,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Invitation sent successfully.",
      invite,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

export const updateUserRole = async (req, res) => {
  try {

    const user = await updateUserRoleService(
      req.params.id,
      req.user.organizationId,
      req.body.role
    );

    return res.status(200).json({
      success: true,
      message: "Role updated successfully.",
      user,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

export const updateUserStatus = async (req, res) => {
  try {

    const user = await updateUserStatusService(
      req.params.id,
      req.user.organizationId,
      req.body.accountStatus
    );

    return res.status(200).json({
      success: true,
      message: "Status updated successfully.",
      user,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};