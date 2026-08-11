import Joi from "joi";

// validation schema for creating a category
export const createCategoryValidation = Joi.object({
  name: Joi.string().trim().required(),

  description: Joi.string().allow("").optional(),
});

// validation schema for updating a category
export const updateCategoryValidation = Joi.object({
  name: Joi.string().trim().optional(),

  description: Joi.string().allow("").optional(),
});