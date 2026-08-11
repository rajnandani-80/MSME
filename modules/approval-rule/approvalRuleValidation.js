import Joi from "joi";

export const createApprovalRuleValidation = Joi.object({
  name: Joi.string().required(),

  condition: Joi.object({
    field: Joi.string().valid("amount").required(),

    operator: Joi.string().valid(">", ">=", "<", "<=", "==").required(),

    value: Joi.number().required(),
  }).required(),

  approverRole: Joi.string()
    .valid("ORGANIZATION_ADMIN", "PROCUREMENT_MANAGER", "FINANCE")
    .required(),

  priority: Joi.number().integer().min(1),

  isActive: Joi.boolean(),
});
