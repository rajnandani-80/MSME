import {
  getAuditLogsService,
  getEntityAuditLogsService,
} from "./auditLogService.js";


// =====================================================
// GET ALL AUDIT LOGS
// =====================================================

export const getAuditLogs = async (
  req,
  res
) => {

  try {

    const {
      entity,
      entityId,
      performedBy,
      action,
      page = 1,
      limit = 20,
    } = req.query;


    const data =
      await getAuditLogsService({

        organizationId:
          req.user.organizationId,

        entity,

        entityId,

        performedBy,

        action,

        page,

        limit,
      });


    return res.status(200).json({

      success: true,

      message:
        "Audit logs fetched successfully.",

      data,

    });

  } catch (error) {

    console.error(
      "Get Audit Logs Error:",
      error
    );


    return res.status(400).json({

      success: false,

      message: error.message,

    });
  }
};


// =====================================================
// GET AUDIT HISTORY OF ONE ENTITY
// =====================================================

export const getEntityAuditLogs = async (
  req,
  res
) => {

  try {

    const {
      entity,
      entityId,
    } = req.params;


    const logs =
      await getEntityAuditLogsService({

        organizationId:
          req.user.organizationId,

        entity,

        entityId,

      });


    return res.status(200).json({

      success: true,

      message:
        "Entity audit history fetched successfully.",

      data: logs,

    });

  } catch (error) {

    console.error(
      "Entity Audit Logs Error:",
      error
    );


    return res.status(400).json({

      success: false,

      message: error.message,

    });
  }
};