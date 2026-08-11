import express from 'express';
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

app.use('/organization',orgRoutes);
app.use('/auth',authRoutes);
app.use('/invite',inviteRoutes);
app.use('/super-admin',superAdminRoutes);
app.use('/department',departmentRoutes);
app.use('/category',categoryRoutes);
app.use('/unit',unitRoutes);
app.use('/approval-rule',approvalRuleRoutes);
app.use('/user',userRoutes);
app.use('/vendor',vendorRoutes);
app.use('/product',productRoutes);
app.use('/vendor-offer',vendorOfferRoutes);
app.use('/product-request',productReqRoutes);
app.use('/purchase-order',purchaseOrderRoutes);
app.use('/good-receipts',goodReceiptRoutes);
app.use('/inventory',inventoryRoutes);
app.use('/dashboard',dashboardRoutes);
app.use('/audit-log',auditLogRoutes);




export default app;


