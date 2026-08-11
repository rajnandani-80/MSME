import Joi from "joi";

export const createVendorValidation = Joi.object({

  companyName: Joi.string().required(),

  contactPerson: Joi.string().required(),

  email: Joi.string().email().required(),

  phone: Joi.string().required(),

  gstNumber: Joi.string().allow("").optional(),

  address: Joi.string().allow("").optional(),

});

export const updateVendorStatusValidation = Joi.object({

  status: Joi.string()
    .valid("ACTIVE", "BLOCKED")
    .required(),

});

export const updateVendorProfileValidation = Joi.object({

  companyName: Joi.string(),

  contactPerson: Joi.string(),

  phone: Joi.string(),

  gstNumber: Joi.string().allow(""),

  address: Joi.string().allow(""),

});