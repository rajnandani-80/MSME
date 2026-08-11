import Joi from "joi";

export const createUnitValidation = Joi.object({
  name: Joi.string().trim().required(),

  symbol: Joi.string().trim().required(),
});

export const updateUnitValidation = Joi.object({
  name: Joi.string().trim().optional(),

  symbol: Joi.string().trim().optional(),
});