import {
  createApprovalRuleService,
  getApprovalRulesService,
  updateApprovalRuleService,
  deleteApprovalRuleService,
} from "./approvalRuleService.js";

export const createApprovalRule = async (req, res) => {
  try {

    const rule = await createApprovalRuleService({
      ...req.body,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Approval rule created successfully.",
      rule,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

export const getApprovalRules = async (req, res) => {

  try {

    const rules = await getApprovalRulesService(
      req.user.organizationId
    );

    return res.status(200).json({
      success: true,
      rules,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }

};

export const updateApprovalRule = async (req, res) => {

  try {

    const rule = await updateApprovalRuleService(
      req.params.id,
      req.user.organizationId,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Approval rule updated successfully.",
      rule,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }

};

export const deleteApprovalRule = async (req, res) => {

  try {

    await deleteApprovalRuleService(
      req.params.id,
      req.user.organizationId
    );

    return res.status(200).json({
      success: true,
      message: "Approval rule deleted successfully.",
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }

};