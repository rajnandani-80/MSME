import AuditLog from "./auditLogModel.js";


// =====================================================
// CREATE AUDIT LOG
// =====================================================

export const createAuditLogService = async ({
  organizationId,
  performedBy,
  performedByRole,
  action,
  entity,
  entityId,
  description,
  oldValue = null,
  newValue = null,
  metadata = {},
  ipAddress,
  userAgent,
}) => {

  if (
    !organizationId ||
    !performedBy ||
    !performedByRole ||
    !action ||
    !entity ||
    !entityId
  ) {
    throw new Error(
      "Required audit log information is missing."
    );
  }


  const auditLog = await AuditLog.create({
    organizationId,
    performedBy,
    performedByRole,
    action,
    entity,
    entityId,
    description,
    oldValue,
    newValue,
    metadata,
    ipAddress,
    userAgent,
  });


  return auditLog;
};


// =====================================================
// GET AUDIT LOGS
// =====================================================

export const getAuditLogsService = async ({
  organizationId,
  entity,
  entityId,
  performedBy,
  action,
  page = 1,
  limit = 20,
}) => {

  const filter = {
    organizationId,
  };


  // Filter by entity
  if (entity) {
    filter.entity = entity;
  }


  // Filter by specific entity ID
  if (entityId) {
    filter.entityId = entityId;
  }


  // Filter by user
  if (performedBy) {
    filter.performedBy = performedBy;
  }


  // Filter by action
  if (action) {
    filter.action = action;
  }


  const skip =
    (Number(page) - 1) * Number(limit);


  const [logs, total] =
    await Promise.all([

      AuditLog.find(filter)
        .populate(
          "performedBy",
          "name email role"
        )
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(Number(limit)),

      AuditLog.countDocuments(filter),
    ]);


  return {
    logs,

    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(
        total / Number(limit)
      ),
    },
  };
};


// =====================================================
// GET SINGLE ENTITY AUDIT HISTORY
// =====================================================

export const getEntityAuditLogsService = async ({
  organizationId,
  entity,
  entityId,
}) => {

  const logs = await AuditLog.find({
    organizationId,
    entity,
    entityId,
  })
    .populate(
      "performedBy",
      "name email role"
    )
    .sort({
      createdAt: -1,
    });


  return logs;
};