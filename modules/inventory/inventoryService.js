import Inventory from "./inventoryModel.js";
import InventoryTransaction from "./inventoryTransactionModel.js";
import Product from "../product/productModel.js";

// =====================================================
// ADJUST STOCK
// Used internally by GRN and Manual Adjustment
// =====================================================

export const adjustStock = async ({
  organizationId,
  productId,
  quantity,
  type,
  referenceId = null,
  referenceType = null,
  performedBy,
  reason = null,
}) => {

  // Validate quantity
  if (
    typeof quantity !== "number" ||
    quantity === 0
  ) {
    throw new Error(
      "Stock adjustment quantity cannot be zero."
    );
  }

  // Check Product
  const product = await Product.findOne({
    _id: productId,
    organizationId,
    isDeleted: false,
  });

  if (!product) {
    throw new Error(
      "Product not found."
    );
  }

  // Find Inventory
  let inventory = await Inventory.findOne({
    organizationId,
    productId,
  });

  // Create inventory record if not exists
  if (!inventory) {
    inventory = await Inventory.create({
      organizationId,
      productId,
      quantity: 0,
      lastUpdatedAt: new Date(),
    });
  }

  // Calculate new quantity
  const previousQuantity =
    inventory.quantity;

  const newQuantity =
    previousQuantity + quantity;

  // Prevent negative stock
  if (newQuantity < 0) {
    throw new Error(
      "Insufficient stock. Inventory cannot become negative."
    );
  }

  // Update inventory
  inventory.quantity =
    newQuantity;

  inventory.lastUpdatedAt =
    new Date();

  await inventory.save();

  // Save transaction history
  await InventoryTransaction.create({
    organizationId,
    productId,
    type,
    quantity,
    previousQuantity,
    newQuantity,
    referenceId,
    referenceType,
    reason,
    performedBy,
  });

  return inventory;
};


// =====================================================
// GET CURRENT INVENTORY
// =====================================================

export const getInventoryService =
  async (organizationId) => {

    const inventory =
      await Inventory.find({
        organizationId,
      })
        .populate(
          "productId",
          "name sku description"
        )
        .sort({
          updatedAt: -1,
        });

    return inventory;
  };


// =====================================================
// GET INVENTORY BY PRODUCT
// =====================================================

export const getInventoryByProductService =
  async ({
    organizationId,
    productId,
  }) => {

    const inventory =
      await Inventory.findOne({
        organizationId,
        productId,
      }).populate(
        "productId",
        "name sku description"
      );

    if (!inventory) {
      throw new Error(
        "Inventory record not found."
      );
    }

    return inventory;
  };


// =====================================================
// MANUAL STOCK ADJUSTMENT
// =====================================================

export const manualAdjustStockService =
  async ({
    productId,
    quantity,
    reason,
    organizationId,
    performedBy,
  }) => {

    if (!reason) {
      throw new Error(
        "Reason is required for manual stock adjustment."
      );
    }

    const inventory =
      await adjustStock({

        organizationId,

        productId,

        quantity,

        type:
          "MANUAL_ADJUSTMENT",

        referenceType:
          "MANUAL_ADJUSTMENT",

        performedBy,

        reason,
      });

    return inventory;
  };


// =====================================================
// GET INVENTORY TRANSACTION HISTORY
// =====================================================

export const getInventoryTransactionsService =
  async ({
    organizationId,
    productId,
  }) => {

    const filter = {
      organizationId,
    };

    if (productId) {
      filter.productId =
        productId;
    }

    const transactions =
      await InventoryTransaction.find(
        filter
      )
        .populate(
          "productId",
          "name sku"
        )
        .populate(
          "performedBy",
          "name email role"
        )
        .sort({
          createdAt: -1,
        });

    return transactions;
  };