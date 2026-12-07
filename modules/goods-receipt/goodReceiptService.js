import GoodsReceipt from "./goodReceiptModel.js";
import PurchaseOrder from "../purchase-order/purchaseOrderModel.js";
import Product from "../product/productModel.js";

import {
  adjustStock,
} from "../inventory/inventoryService.js";


export const createGoodsReceiptService = async ({
  purchaseOrderId,
  receivedItems,
  organizationId,
  receivedBy,
  notes,
}) => {

  // -----------------------------------
  // 1. Find Purchase Order
  // -----------------------------------

  const purchaseOrder =
    await PurchaseOrder.findOne({
      _id: purchaseOrderId,
      organizationId,
      isDeleted: false,
    });

  if (!purchaseOrder) {
    throw new Error(
      "Purchase order not found."
    );
  }


  // -----------------------------------
  // 2. PO must be dispatched
  // -----------------------------------

  if (
    purchaseOrder.status !== "DISPATCHED"
  ) {
    throw new Error(
      "Goods can only be received after the PO is dispatched."
    );
  }


  // -----------------------------------
  // 3. Check if GRN already exists
  // -----------------------------------

  const existingGRN =
    await GoodsReceipt.findOne({
      purchaseOrderId,
      organizationId,
      isDeleted: false,
    });

  if (existingGRN) {
    throw new Error(
      "Goods receipt already exists for this purchase order."
    );
  }


  // -----------------------------------
  // 4. Validate received items
  // -----------------------------------

  const grnItems = [];


  for (const receivedItem of receivedItems) {

    const poItem =
      purchaseOrder.items.find(
        (item) =>
          item.productId.toString() ===
          receivedItem.productId.toString()
      );

    if (!poItem) {

      throw new Error(
        `Product ${receivedItem.productId} is not part of this purchase order.`
      );

    }


    // -----------------------------------
    // Validate quantity
    // -----------------------------------

    if (receivedItem.quantityReceived > poItem.quantity) {

      throw new Error(
        `Received quantity for product ${receivedItem.productId} cannot exceed ordered quantity.`

      );

    }

    if (receivedItem.quantityDamaged > receivedItem.quantityReceived) {
      throw new Error(
        `Damaged quantity for product ${receivedItem.productId} cannot exceed received quantity.`
      );
    }


    // -----------------------------------
    // Product validation
    // -----------------------------------

    const product =
      await Product.findOne({
        _id: receivedItem.productId,
        organizationId,
        isDeleted: false,
      });

    if (!product) {

      throw new Error(
        `Product ${receivedItem.productId} not found.`
      );

    }


    grnItems.push({
      productId:
        receivedItem.productId,

      quantityReceived:
        receivedItem.quantityReceived,

      quantityDamaged:
        receivedItem.quantityDamaged || 0,
    });

  }


  // -----------------------------------
  // 5. Create GRN
  // -----------------------------------

  const goodsReceipt =
    await GoodsReceipt.create({

      organizationId,

      purchaseOrderId,

      receivedBy,

      receivedItems: grnItems,

      notes,

      status: "RECEIVED",

      receivedAt: new Date(),

    });


  // -----------------------------------
  // 6. Update Inventory
  // -----------------------------------

  for (const item of grnItems) {

    // Only usable quantity enters inventory
    const usableQuantity =
      item.quantityReceived -
      item.quantityDamaged;


    if (usableQuantity > 0) {

      await adjustStock({
        organizationId,

        productId:
          item.productId,

        quantity:
          usableQuantity,

        type: "PURCHASE_RECEIPT",

        performedBy: receivedBy,

        referenceId:
          goodsReceipt._id,

        referenceType:
          "GOODS_RECEIPT",

      });

    }

  }


  // -----------------------------------
  // 7. Update PO status
  // -----------------------------------

  purchaseOrder.status =
    "RECEIVED";

  purchaseOrder.receivedAt =
    new Date();

  await purchaseOrder.save();


  return goodsReceipt;
};



export const getGoodsReceiptByPOService =
  async (
    poId,
    organizationId
  ) => {

    const goodsReceipt =
      await GoodsReceipt.findOne({

        purchaseOrderId: poId,

        organizationId,

        isDeleted: false,

      })
        .populate(
          "purchaseOrderId",
          "poNumber totalAmount status expectedDeliveryDate"
        )
        .populate(
          "receivedBy",
          "name email"
        )
        .populate(
          "receivedItems.productId",
          "name sku"
        );

    if (!goodsReceipt) {

      throw new Error(
        "Goods receipt not found."
      );

    }

    return goodsReceipt;
  };

