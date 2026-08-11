import Category from "./categoryModel.js";

import {
  createRecord,
  getAllRecords,
  updateRecord,
  deleteRecord,
} from "../../common/baseCrudService.js";

// Create Category
export const createCategoryService = async (data) => {
  return createRecord(
    Category,
    data,
    {
      name: data.name,
      organizationId: data.organizationId,
      isDeleted: false,
    }
  );
};

// Get Categories
export const getCategoriesService = async (organizationId) => {
  return getAllRecords(Category, organizationId);
};

// Update Category
export const updateCategoryService = async (
  id,
  organizationId,
  data
) => {
  return updateRecord(
    Category,
    id,
    organizationId,
    data
  );
};

// Delete Category
export const deleteCategoryService = async (
  id,
  organizationId
) => {
  return deleteRecord(
    Category,
    id,
    organizationId
  );
};

