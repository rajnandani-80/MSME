import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: function () {
        return this.role !== "SUPER_ADMIN";
      },
    },
    departmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: function () {
        return (
          this.role === "EMPLOYEE" ||
          this.role === "PROCUREMENT_MANAGER" ||
          this.role === "WAREHOUSE_STAFF" ||
          this.role === "FINANCE"
        );
      },
    },
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: function () {
        return this.role === "VENDOR";
      },
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      trim: true,
    },

    designation: String,

    role: {
      type: String,
      enum: [
        "SUPER_ADMIN",
        "ORGANIZATION_ADMIN",
        "EMPLOYEE",
        "PROCUREMENT_MANAGER",
        "WAREHOUSE_STAFF",
        "FINANCE",
        "VENDOR",
      ],
      required: true,
    },
    accountStatus: {
      type: String,
      enum: ["PENDING", "ACTIVE", "INACTIVE", "SUSPENDED"],
      default: "PENDING",
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    refreshToken: {
      type: String,
    },
    refreshTokenExpiresAt: {
      type: Date,
    },
    lastLoginAt: Date,
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

const userModel = mongoose.model("User", userSchema);
export default userModel;
