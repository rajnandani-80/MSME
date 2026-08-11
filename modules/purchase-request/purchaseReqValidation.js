import Joi from "joi";

export const createPurchaseRequestValidation =
  Joi.object({

    departmentId: Joi.string().required(),

    justification: Joi.string().required(),

    items: Joi.array()
      .items(
        Joi.object({

          productId: Joi.string().required(),

          quantity: Joi.number()
            .integer()
            .min(1)
            .required(),

        })
      )
      .min(1)
      .required(),

  });

export const rejectPurchaseRequestValidation =
  Joi.object({

    reason: Joi.string().required(),

  });