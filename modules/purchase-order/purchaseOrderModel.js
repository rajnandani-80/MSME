import mongoose from "mongoose";

const purchaseOrderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    unitPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    _id: false,
  }
);

const purchaseOrderSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },

    purchaseRequestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PurchaseRequest",
      required: true,
    },

    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true,
    },

    vendorOfferId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "VendorOffer",
      required: true,
    },

    poNumber: {
      type: String,
      required: true,
      unique: true,
    },

    items: [purchaseOrderItemSchema],

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    expectedDeliveryDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "CREATED",
        "ACCEPTED",
        "DISPATCHED",
        "RECEIVED",
        "CLOSED",
        "CANCELLED",
      ],
      default: "CREATED",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    acceptedAt: Date,
    dispatchedAt: Date,
    receivedAt: Date,
    closedAt: Date,

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

purchaseOrderSchema.index({
  organizationId: 1,
  status: 1,
});

purchaseOrderSchema.index({
  vendorId: 1,
  status: 1,
});

export default mongoose.model(
  "PurchaseOrder",
  purchaseOrderSchema
);