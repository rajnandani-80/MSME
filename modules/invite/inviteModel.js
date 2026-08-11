import mongoose from "mongoose";

const inviteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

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

    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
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

    token: {
      type: String,
      required: true,
      unique: true,
    },

    inviteStatus: {
      type: String,
      enum: ["PENDING", "ACCEPTED", "EXPIRED", "REVOKED"],
      default: "PENDING",
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    acceptedAt: {
      type: Date,
      default: null,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Invite = mongoose.model("Invite", inviteSchema);

export default Invite;
