import Joi from "joi";

export const createProductValidation = Joi.object({

  name: Joi.string().required(),

  categoryId: Joi.string().required(),

  unitId: Joi.string().required(),

  sku: Joi.string().allow(""),

  description: Joi.string().allow(""),

  specifications: Joi.object().pattern(
    Joi.string(),
    Joi.string()
  ),
});

export const updateProductValidation =
  createProductValidation.fork(
    ["name", "categoryId", "unitId"],
    (schema) => schema.optional()
  );