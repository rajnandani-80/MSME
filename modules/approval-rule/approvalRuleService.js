import ApprovalRule from "./approvalRuleModel.js";

export const createApprovalRuleService = async ({
  name,
  condition,
  approverRole,
  priority,
  organizationId,
  createdBy,
}) => {

  const exists = await ApprovalRule.findOne({
    organizationId,
    priority,
  });

  if (exists) {
    throw new Error(
      "Priority already exists."
    );
  }

  return await ApprovalRule.create({
    name,
    condition,
    approverRole,
    priority,
    organizationId,
    createdBy,
  });

};

export const getApprovalRulesService = async (
  organizationId
) => {

  return await ApprovalRule.find({
    organizationId,
  }).sort({
    priority: 1,
  });

};

export const updateApprovalRuleService = async (
  id,
  organizationId,
  data
) => {

  const rule = await ApprovalRule.findOne({
    _id: id,
    organizationId,
  });

  if (!rule) {
    throw new Error("Rule not found.");
  }

  Object.assign(rule, data);

  await rule.save();

  return rule;

};

export const deleteApprovalRuleService = async (
  id,
  organizationId
) => {

  const rule = await ApprovalRule.findOne({
    _id: id,
    organizationId,
  });

  if (!rule) {
    throw new Error("Rule not found.");
  }

  await rule.deleteOne();

};


