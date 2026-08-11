import {
  createProductService,
  getProductsService,
  updateProductService,
} from "./productService.js";

export const createProduct = async (req, res) => {
  try {

    const product = await createProductService({
      ...req.body,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
      product,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

export const getProducts = async (req, res) => {
  try {

    const products = await getProductsService(
      req.user.organizationId,
      req.query.categoryId
    );

    return res.status(200).json({
      success: true,
      products,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

export const updateProduct = async (req, res) => {
  try {

    const product = await updateProductService(
      req.params.id,
      req.user.organizationId,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      product,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};