import Joi from "joi";

// Validation schema for creating a department
export const createDepartmentValidation = Joi.object({
  name: Joi.string().trim().required(),

  description: Joi.string().allow("").optional(),
});


// Validation schema for updating a department
export const updateDepartmentValidation = Joi.object({
  name: Joi.string().trim(),

  description: Joi.string().allow(""),
});