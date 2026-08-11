import Product from "./productModel.js";
import Category from "../category/categoryModel.js";
import Unit from "../unit/unitModel.js";

export const createProductService = async ({
  name,
  categoryId,
  unitId,
  sku,
  description,
  specifications,
  organizationId,
  createdBy,
}) => {
  const exists = await Product.findOne({
    organizationId,
    categoryId,
    name,
    isDeleted: false,
  });

  if (exists) {
    throw new Error("Product already exists.");
  }

  const category = await Category.findOne({
    _id: categoryId,
    organizationId,
    isDeleted: false,
  });

  if (!category) {
    throw new Error("Category not found.");
  }

  const unit = await Unit.findOne({
    _id: unitId,
    organizationId,
    isDeleted: false,
  });

  if (!unit) {
    throw new Error("Unit not found.");
  }

  return await Product.create({
    name,
    categoryId,
    unitId,
    sku,
    description,
    specifications,
    organizationId,
    createdBy,
  });
};

export const getProductsService = async (organizationId, categoryId) => {
  const filter = {
    organizationId,
    isDeleted: false,
  };

  if (categoryId) {
    filter.categoryId = categoryId;
  }

  return await Product.find(filter)
    .populate("categoryId", "name")
    .populate("unitId", "name symbol")
    .sort({ createdAt: -1 });
};

export const updateProductService = async (id, organizationId, data) => {
  const product = await Product.findOne({
    _id: id,
    organizationId,
    isDeleted: false,
  });

  if (!product) {
    throw new Error("Product not found.");
  }

  if (data.categoryId) {
    const category = await Category.findOne({
      _id: data.categoryId,
      organizationId,
      isDeleted: false,
    });

    if (!category) {
      throw new Error("Category not found.");
    }
  }

  if (data.unitId) {
    const unit = await Unit.findOne({
      _id: data.unitId,
      organizationId,
      isDeleted: false,
    });

    if (!unit) {
      throw new Error("Unit not found.");
    }
  }

  Object.assign(product, data);

  await product.save();

  return product;
};
