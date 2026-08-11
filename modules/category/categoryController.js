import {
  createCategoryService,
  deleteCategoryService,
  getCategoriesService,
  updateCategoryService,
} from "./categoryService.js";

// Create Category
export const createCategory = async (req, res) => {
  try {
    console.log(req.user);
    console.log(req.user.organizationId);
    const category = await createCategoryService({
      ...req.body,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully.",
      category,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Categories
export const getCategories = async (req, res) => {
  try {
    const categories = await getCategoriesService(req.user.organizationId);

    return res.status(200).json({
      success: true,
      categories,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// Update Category
export const updateCategory = async (req, res) => {
  try {
    const category = await updateCategoryService(
      req.params.id,
      req.user.organizationId,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: "Category updated successfully.",
      category,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete Category
export const deleteCategory = async (req, res) => {
  try {
    await deleteCategoryService(req.params.id, req.user.organizationId);

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully.",
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

