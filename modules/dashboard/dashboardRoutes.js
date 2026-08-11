import express from "express";

import { authenticate, authorize } from "../../middleware/authMiddleware.js";


import {
  getDashboardSummary,
} from "./dashboardController.js";


const dashboardRoutes =
  express.Router();


// =====================================================
// GET DASHBOARD SUMMARY
// =====================================================

dashboardRoutes.get(
  "/summary",
  authenticate,
  getDashboardSummary
);


export default dashboardRoutes;