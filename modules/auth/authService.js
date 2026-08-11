import bcrypt from "bcrypt";
import User from "../user/userModel.js";
import Invite from "../invite/inviteModel.js";
import jwt from "jsonwebtoken";
import {
  accessTokenGenerator,
  refreshTokenGenerator,
} from "../../utils/generateToken.js";

// User login Service
export const userLoginService = async (email, password) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordMatched = await bcrypt.compare(password, user.password);

  if (!isPasswordMatched) {
    throw new Error("Invalid email or password");
  }

  const accessToken = accessTokenGenerator(user);
  const refreshToken = refreshTokenGenerator(user);

  user.refreshToken = refreshToken;
  user.refreshTokenExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await user.save();

  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
    },
  };
};

// Refresh Token Service
export const refreshTokenService = async (refreshToken) => {
  if (!refreshToken) {
    throw new Error("Refresh token not found");
  }

  // Verify JWT
  const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

  // Find User
  const user = await User.findById(decoded.id);

  if (!user) {
    throw new Error("User not found");
  }

  // Compare Refresh Token
  if (user.refreshToken !== refreshToken) {
    throw new Error("Invalid refresh token");
  }

  // Check Expiry
  if (user.refreshTokenExpiresAt < new Date()) {
    throw new Error("Refresh token expired");
  }

  // Generate New Access Token
  const accessToken = accessTokenGenerator(user);

  return accessToken;
};

export const userLogoutService = async (userId) => {
  try {
    const user = await User.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    user.refreshToken = null;
    user.refreshTokenExpiresAt = null;

    await user.save();
  } catch (error) {
    throw new Error("Error occurred while logging out");
  }
};

export const setPasswordService = async ({ token, password }) => {
  // Find Invite
  const invite = await Invite.findOne({ token });

  if (!invite) {
    throw new Error("Invalid invite link");
  }

  // Check Status
  if (invite.inviteStatus !== "PENDING") {
    throw new Error("Invite already used");
  }

  // Check Expiry
  if (invite.expiresAt < new Date()) {
    throw new Error("Invite expired");
  }

  // Find User
  const user = await User.findById(invite.userId);

  if (!user) {
    throw new Error("User not found");
  }

  // Hash Password
  const hashedPassword = await bcrypt.hash(password, 12);

  // Update User
  user.password = hashedPassword;
  user.isEmailVerified = true;
  user.accountStatus = "ACTIVE";

  await user.save();

  // Update Invite
  invite.inviteStatus = "ACCEPTED";
  invite.acceptedAt = new Date();

  await invite.save();

  return {
    id: user._id,
    email: user.email,
    role: user.role,
  };
};
