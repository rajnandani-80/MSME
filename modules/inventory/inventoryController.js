import {
  getInventoryService,
  getInventoryByProductService,
  manualAdjustStockService,
  getInventoryTransactionsService,
} from "./inventoryService.js";


// =====================================================
// GET CURRENT INVENTORY
// =====================================================

export const getInventory =
  async (req, res) => {

    try {

      const inventory =
        await getInventoryService(
          req.user.organizationId
        );

      return res.status(200).json({

        success: true,

        message:
          "Inventory fetched successfully.",

        data: inventory,

      });

    } catch (error) {

      return res.status(400).json({

        success: false,

        message: error.message,

      });

    }
  };


// =====================================================
// GET INVENTORY BY PRODUCT
// =====================================================

export const getInventoryByProduct =
  async (req, res) => {

    try {

      const inventory =
        await getInventoryByProductService({

          organizationId:
            req.user.organizationId,

          productId:
            req.params.productId,

        });

      return res.status(200).json({

        success: true,

        message:
          "Inventory fetched successfully.",

        data: inventory,

      });

    } catch (error) {

      return res.status(400).json({

        success: false,

        message: error.message,

      });

    }
  };


// =====================================================
// MANUAL STOCK ADJUSTMENT
// =====================================================

export const manualAdjustStock =
  async (req, res) => {

    try {

      const inventory =
        await manualAdjustStockService({

          productId:
            req.params.productId,

          quantity:
            req.body.quantity,

          reason:
            req.body.reason,

          organizationId:
            req.user.organizationId,

          performedBy:
            req.user.id,

        });

      return res.status(200).json({

        success: true,

        message:
          "Inventory adjusted successfully.",

        data: inventory,

      });

    } catch (error) {

      return res.status(400).json({

        success: false,

        message: error.message,

      });

    }
  };


// =====================================================
// GET INVENTORY TRANSACTIONS
// =====================================================

export const getInventoryTransactions =
  async (req, res) => {

    try {

      const transactions =
        await getInventoryTransactionsService({

          organizationId:
            req.user.organizationId,

          productId:
            req.query.productId,

        });

      return res.status(200).json({

        success: true,

        message:
          "Inventory transactions fetched successfully.",

        data: transactions,

      });

    } catch (error) {

      return res.status(400).json({

        success: false,

        message: error.message,

      });

    }
  };