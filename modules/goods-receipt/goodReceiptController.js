import {
  createGoodsReceiptService,
  getGoodsReceiptByPOService,
} from "./goodReceiptService.js";


export const createGoodsReceipt =
  async (req, res) => {

    try {

      const goodsReceipt =
        await createGoodsReceiptService({

          purchaseOrderId:
            req.body.purchaseOrderId,

          receivedItems:
            req.body.receivedItems,

          notes:
            req.body.notes,

          organizationId:
            req.user.organizationId,

          receivedBy:
            req.user.id,

        });


      return res.status(201).json({

        success: true,

        message:
          "Goods receipt created successfully.",

        data: goodsReceipt,

      });

    } catch (error) {

      return res.status(400).json({

        success: false,

        message: error.message,

      });

    }
  };



  export const getGoodsReceiptByPO =
  async (req, res) => {

    try {

      const goodsReceipt =
        await getGoodsReceiptByPOService(

          req.params.poId,

          req.user.organizationId

        );


      return res.status(200).json({

        success: true,

        data: goodsReceipt,

      });

    } catch (error) {

      return res.status(400).json({

        success: false,

        message: error.message,

      });

    }
  };