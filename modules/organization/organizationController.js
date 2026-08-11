import {
  getOrganizationByIdService,
  updateOrganizationService,
} from "./organizationService.js";


// GET ORGANIZATION BY ID
export const getOrganizationById = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Missing Organization Id",
      });
    }

    const result = await getOrganizationByIdService(id);
    return res.status(201).json({
      success: true,
      message: "Organization fetched Successfully",
      result,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

// UPDATE ORGANIZATION
export const updateOrganization = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Missing Organization Id",
      });
    }

    const { name, phone, address, logo, status } = req.body;

    const result = await updateOrganizationService(
      id,
      name,
      phone,
      address,
      logo,
      status,
    );

    return res.status(201).json({
      success: true,
      message: "Organization Updates Successfully",
      result,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

