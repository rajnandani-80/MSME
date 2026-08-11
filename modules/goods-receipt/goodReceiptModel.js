import mongoose from "mongoose";

const receivedItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    quantityReceived: {
      type: Number,
      required: true,
      min: 0,
    },

    quantityDamaged: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    _id: false,
  }
);

const goodsReceiptSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },

    purchaseOrderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PurchaseOrder",
      required: true,
    },

    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    receivedItems: {
      type: [receivedItemSchema],
      required: true,
    },

    status: {
      type: String,
      enum: [
        "RECEIVED",
        "PARTIALLY_RECEIVED",
      ],
      default: "RECEIVED",
    },

    receivedAt: {
      type: Date,
      default: Date.now,
    },

    notes: {
      type: String,
      trim: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

goodsReceiptSchema.index({
  organizationId: 1,
  purchaseOrderId: 1,
});

export default mongoose.model(
  "GoodsReceipt",
  goodsReceiptSchema
);