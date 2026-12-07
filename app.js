import express from 'express';
import cors from "cors";
const app = express();

import cookieParser from "cookie-parser";

// Imports Routes
import orgRoutes from './modules/organization/organizationRoutes.js';
import authRoutes from './modules/auth/authRoutes.js';
import inviteRoutes from './modules/invite/inviteRoutes.js';
import superAdminRoutes from './modules/super-admin/superAdminRoutes.js';
import departmentRoutes from './modules/department/departmentRoutes.js';
import categoryRoutes from './modules/category/categoryRoutes.js';
import unitRoutes from './modules/unit/unitRoutes.js';
import approvalRuleRoutes from './modules/approval-rule/approvalRuleRoutes.js';
import userRoutes from './modules/user/userRoutes.js';
import vendorRoutes from './modules/vendor/vendorRoutes.js';
import productRoutes from './modules/product/productRoutes.js';
import vendorOfferRoutes from './modules/vendor-product-offer/vendorOfferRoutes.js';
import productReqRoutes from './modules/purchase-request/purchaseReqRoutes.js';
import purchaseOrderRoutes from './modules/purchase-order/purchaseOrderRoutes.js';
import goodReceiptRoutes from './modules/goods-receipt/goodReceiptRoutes.js';
import inventoryRoutes from './modules/inventory/inventoryRoutes.js';
import dashboardRoutes from './modules/dashboard/dashboardRoutes.js';
import auditLogRoutes from './modules/audit-log/auditLogRoutes.js';

// Middleware to log requests and responses
app.use((req, res, next) => {
  res.on("finish", () => {
    console.log(
      `${req.method} ${req.originalUrl} - ${res.statusCode}`
    );
  });

  next();
});

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  credentials: true,
}));

app.use('/api/organization', orgRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/invite', inviteRoutes);
app.use('/api/super-admin', superAdminRoutes);
app.use('/api/department', departmentRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/unit', unitRoutes);
app.use('/api/approval-rule', approvalRuleRoutes);
app.use('/api/user', userRoutes);
app.use('/api/vendor', vendorRoutes);
app.use('/api/product', productRoutes);
app.use('/api/vendor-offer', vendorOfferRoutes);
app.use('/api/product-request', productReqRoutes);
app.use('/api/purchase-order', purchaseOrderRoutes);
app.use('/api/good-receipts', goodReceiptRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/audit-log', auditLogRoutes);




export default app;


