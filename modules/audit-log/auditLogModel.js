import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },

    // User who performed the action
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    performedByRole: {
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

    // What happened
    action: {
      type: String,
      required: true,
      trim: true,
    },

    // Module/entity on which action happened
    entity: {
      type: String,
      required: true,
      trim: true,
    },

    // ID of affected document
    entityId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    // Optional description
    description: {
      type: String,
      trim: true,
    },

    // Previous state
    oldValue: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    // New state
    newValue: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    // Optional extra information
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    ipAddress: {
      type: String,
    },

    userAgent: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);


// Useful indexes
auditLogSchema.index({
  organizationId: 1,
  createdAt: -1,
});

auditLogSchema.index({
  organizationId: 1,
  entity: 1,
  entityId: 1,
});

auditLogSchema.index({
  organizationId: 1,
  performedBy: 1,
});


const AuditLog = mongoose.model(
  "AuditLog",
  auditLogSchema
);

export default AuditLog;