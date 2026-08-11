import express from 'express';
const purchaseReqRoutes = express.Router();

import {
    createPurchaseRequestValidation,
    rejectPurchaseRequestValidation,
} from './purchaseReqValidation.js';

import { authenticate, authorize } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";

import {
    createPurchaseRequest,
    getPurchaseRequests,
    approvePurchaseRequest,
    rejectPurchaseRequest,
} from './purchaseReqController.js';

purchaseReqRoutes.post(
    "/",
    authenticate,
    authorize("EMPLOYEE"),
    validate(createPurchaseRequestValidation),
    createPurchaseRequest
);

purchaseReqRoutes.get(
    "/",
    authenticate,
    authorize(
        "EMPLOYEE",
        "PROCUREMENT_MANAGER"
    ),
    getPurchaseRequests
);

purchaseReqRoutes.patch(
    "/:id/approve",
    authenticate,
    authorize("PROCUREMENT_MANAGER"),
    approvePurchaseRequest
);

purchaseReqRoutes.patch(
    "/:id/reject",
    authenticate,
    authorize("PROCUREMENT_MANAGER"),
    validate(rejectPurchaseRequestValidation),
    rejectPurchaseRequest
);




export default purchaseReqRoutes;