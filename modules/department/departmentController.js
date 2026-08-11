import {
  createDepartmentService,
  deleteDepartmentService,
  getDepartmentsService,
  updateDepartmentService,
} from "./departmentService.js";

// Create Department
export const createDepartment = async (req, res) => {
  try {
    const department = await createDepartmentService({
      ...req.body,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Department created successfully.",
      department,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Departments
export const getDepartments = async (req, res) => {
  try {
    const departments = await getDepartmentsService(req.user.organizationId);

    return res.status(200).json({
      success: true,
      departments,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// Update Department
export const updateDepartment = async (req, res) => {
  try {
    const department = await updateDepartmentService(
      req.params.id,
      req.user.organizationId,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: "Department updated successfully.",
      department,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete Department
export const deleteDepartment = async (req, res) => {
  try {
    await deleteDepartmentService(req.params.id, req.user.organizationId);

    return res.status(200).json({
      success: true,
      message: "Department deleted successfully.",
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

