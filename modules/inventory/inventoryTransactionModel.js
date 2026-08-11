import mongoose from "mongoose";

const inventoryTransactionSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    type: {
      type: String,
      enum: [
        "PURCHASE_RECEIPT",
        "MANUAL_ADJUSTMENT",
      ],
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
    },

    previousQuantity: {
      type: Number,
      required: true,
    },

    newQuantity: {
      type: Number,
      required: true,
    },

    referenceId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    referenceType: {
      type: String,
      enum: [
        "GOODS_RECEIPT",
        "MANUAL_ADJUSTMENT",
      ],
      default: null,
    },

    reason: {
      type: String,
      trim: true,
    },

    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

inventoryTransactionSchema.index({
  organizationId: 1,
  productId: 1,
  createdAt: -1,
});

const InventoryTransaction =
  mongoose.model(
    "InventoryTransaction",
    inventoryTransactionSchema
  );

export default InventoryTransaction;