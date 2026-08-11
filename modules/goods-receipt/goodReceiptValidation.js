import Joi from "joi";

export const createGoodsReceiptValidation = Joi.object({
  purchaseOrderId: Joi.string()
    .required(),

  receivedItems: Joi.array()
    .items(
      Joi.object({
        productId: Joi.string()
          .required(),

        quantityReceived: Joi.number()
          .integer()
          .min(0)
          .required(),

        quantityDamaged: Joi.number()
          .integer()
          .min(0)
          .default(0),
      })
    )
    .min(1)
    .required(),

  notes: Joi.string()
    .allow("")
    .optional(),
});