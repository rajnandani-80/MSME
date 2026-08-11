import Joi from "joi";

export const createVendorOfferValidation = Joi.object({

  productId: Joi.string().required(),

  price: Joi.number().positive().required(),

  currency: Joi.string().default("INR"),

  moq: Joi.number().integer().min(1).required(),

  leadTimeDays: Joi.number().integer().min(1).required(),

});

export const updateVendorOfferValidation = Joi.object({

  price: Joi.number().positive(),

  currency: Joi.string(),

  moq: Joi.number().integer().min(1),

  leadTimeDays: Joi.number().integer().min(1),

});

export const approveVendorOfferValidation = Joi.object({

  status: Joi.string()
    .valid("APPROVED", "REJECTED")
    .required(),

});