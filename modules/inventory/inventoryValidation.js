import Joi from "joi";

export const manualAdjustmentValidation =
  Joi.object({
    quantity: Joi.number()
      .integer()
      .not(0)
      .required()
      .messages({
        "number.base":
          "Quantity must be a number.",

        "number.integer":
          "Quantity must be an integer.",

        "number.invalid":
          "Quantity cannot be zero.",

        "any.required":
          "Quantity is required.",
      }),

    reason: Joi.string()
      .trim()
      .min(3)
      .required()
      .messages({
        "string.empty":
          "Reason is required.",

        "string.min":
          "Reason must be at least 3 characters.",

        "any.required":
          "Reason is required.",
      }),
  });