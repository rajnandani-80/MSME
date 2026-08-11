import {
  getDashboardSummaryService,
} from "./dashboardService.js";


export const getDashboardSummary =
  async (req, res) => {

    try {

      const data =
        await getDashboardSummaryService({

          organizationId:
            req.user.organizationId,

          userId:
            req.user.id,

          role:
            req.user.role,
        });


      return res.status(200).json({

        success: true,

        message:
          "Dashboard summary fetched successfully.",

        data,

      });

    } catch (error) {

      console.error(
        "Dashboard Error:",
        error
      );

      return res.status(400).json({

        success: false,

        message:
          error.message,

      });
    }
  };