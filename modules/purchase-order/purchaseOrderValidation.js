import Joi from "joi";

export const createPurchaseOrderValidation = Joi.object({
  purchaseRequestId: Joi.string().required(),

  vendorOfferId: Joi.string().required(),

  expectedDeliveryDate: Joi.date()
    .greater("now")
    .required(),
});