import crypto from "crypto";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import User from "../user/userModel.js";
import Invite from "./inviteModel.js";

import { sendInviteEmail } from "../notification/notificationService.js";


export const createInviteService = async ({
  name,
  email,
  role,
  organizationId,
  departmentId,
  createdBy,
  vendorId,
}) => {
  // Check Existing User
  const existingUser = await User.findOne({ email });
  console.log("Existing User:", existingUser);

  if (existingUser) {
    throw new Error("Email already registered.");
  }

  // Random Password
  const tempPassword = crypto.randomBytes(8).toString("hex");
  const hashedPassword = await bcrypt.hash(tempPassword, 12);

  // Create Pending User
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role,
    organizationId,
    departmentId,
    accountStatus: "PENDING",
    isEmailVerified: false,
    vendorId,
  });

  // Generate Invite Token
  const token = jwt.sign(
    {
      userId: user._id,
      email,
      organizationId,
      departmentId,
    },
    process.env.JWT_ACCESS_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN,
    },
  );

  // Expiry
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  // Save Invite
  const invite = await Invite.create({
    email,
    userId: user._id,
    organizationId,
    departmentId,
    role,
    token,
    inviteStatus: "PENDING",
    expiresAt,
    createdBy,
  });

  const inviteLink = `${process.env.FRONTEND_URL}/accept-invite/${token}`;

  await sendInviteEmail({
    name,
    email,
    role,
    inviteLink,
  });

  return {
    inviteId: invite._id,
    userId: user._id,
    email: invite.email,
    invite_status: invite.inviteStatus,
    expiresAt: invite.expiresAt,
  };
};


export const getInviteByTokenService = async (token) => {

  // Find Invite
  const invite = await Invite.findOne({ token });

  if (!invite) {
    throw new Error("Invalid invite link.");
  }

  // Check Expiry
  if (invite.expiresAt < new Date()) {
    throw new Error("Invite link has expired.");
  }

  // Check Status
  if (invite.inviteStatus !== "PENDING") {
    throw new Error("Invite has already been accepted.");
  }

  // Get User Details
  const user = await User.findById(invite.userId)
  .populate("departmentId", "name");

  if (!user) {
    throw new Error("User not found.");
  }

  return {
    name: user.name,
    email: user.email,
    role: user.role,
    organizationId: user.organizationId,
    departmentId: user.departmentId,
  };
};