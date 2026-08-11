import Joi from "joi";

export const inviteUserValidation = Joi.object({
  name: Joi.string().trim().required(),

  email: Joi.string().email().required(),

  role: Joi.string()
    .valid(
      "EMPLOYEE",
      "PROCUREMENT_MANAGER",
      "WAREHOUSE_STAFF",
      "FINANCE"
    )
    .required(),

  departmentId: Joi.string().required(),
});


export const updateRoleValidation = Joi.object({
  role: Joi.string()
    .valid(
      "EMPLOYEE",
      "PROCUREMENT_MANAGER",
      "WAREHOUSE_STAFF",
      "FINANCE"
    )
    .required(),
});


export const updateStatusValidation = Joi.object({
  accountStatus: Joi.string()
    .valid("ACTIVE", "INACTIVE")
    .required(),
});