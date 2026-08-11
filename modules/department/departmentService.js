import Department from "./departmentModel.js";

import {
  createRecord,
  getAllRecords,
  updateRecord,
  deleteRecord,
} from "../../common/baseCrudService.js";

// Create Department 
export const createDepartmentService = (data) => {

  return createRecord(
    Department,
    data,
    {
      name: data.name,
      organizationId: data.organizationId,
      isDeleted: false,
    }
  );

};

// Get Departments
export const getDepartmentsService = (organizationId) => {

  return getAllRecords(
    Department,
    organizationId
  );

};

// Update Department
export const updateDepartmentService = (
  id,
  organizationId,
  data
) => {

  return updateRecord(
    Department,
    id,
    organizationId,
    data
  );

};

// Delete Department
export const deleteDepartmentService = (
  id,
  organizationId
) => {

  return deleteRecord(
    Department,
    id,
    organizationId
  );

};