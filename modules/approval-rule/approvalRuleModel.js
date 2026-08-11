import mongoose from "mongoose";

const approvalRuleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    condition: {
      field: {
        type: String,
        enum: ["amount"],
        required: true,
      },

      operator: {
        type: String,
        enum: [">", ">=", "<", "<=", "=="],
        required: true,
      },

      value: {
        type: Number,
        required: true,
      },
    },

    approverRole: {
      type: String,
      enum: [
        "ORGANIZATION_ADMIN",
        "PROCUREMENT_MANAGER",
        "FINANCE",
      ],
      required: true,
    },

    priority: {
      type: Number,
      default: 1,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

approvalRuleSchema.index(
  {
    organizationId: 1,
    priority: 1,
  },
  {
    unique: true,
  }
);

export default mongoose.model(
  "ApprovalRule",
  approvalRuleSchema
);