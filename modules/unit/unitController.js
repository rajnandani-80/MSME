import {
  createUnitService,
  deleteUnitService,
  getUnitsService,
  updateUnitService,
} from "./unitService.js";

// Create Unit
export const createUnit = async (req, res) => {
  try {
    console.log(req.user);
    console.log(req.user.organizationId);
    const unit = await createUnitService({
      ...req.body,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Unit created successfully.",
      unit,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Units
export const getUnits = async (req, res) => {
  try {
    const units = await getUnitsService(req.user.organizationId);

    return res.status(200).json({
      success: true,
      units,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// Update Unit
export const updateUnit = async (req, res) => {
  try {
    const unit = await updateUnitService(
      req.params.id,
      req.user.organizationId,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: "Unit updated successfully.",
      unit,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete Unit
export const deleteUnit = async (req, res) => {
  try {
    await deleteUnitService(req.params.id, req.user.organizationId);

    return res.status(200).json({
      success: true,
      message: "Unit deleted successfully.",
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

