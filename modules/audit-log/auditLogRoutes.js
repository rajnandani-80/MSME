import express from "express";

import { authenticate, authorize } from "../../middleware/authMiddleware.js";


import {
  getAuditLogs,
  getEntityAuditLogs,
} from "./auditLogController.js";


const auditLogRoutes = express.Router();


// =====================================================
// GET ALL AUDIT LOGS
// =====================================================

auditLogRoutes.get(
  "/",
  authenticate,
  authorize("ORGANIZATION_ADMIN"),
  getAuditLogs
);


// =====================================================
// GET AUDIT HISTORY OF ENTITY
// =====================================================

auditLogRoutes.get(
  "/entity/:entity/:entityId",
  authenticate,
  authorize("ORGANIZATION_ADMIN"),
  getEntityAuditLogs
);


export default auditLogRoutes;