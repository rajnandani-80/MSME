import {
  createOrganizationService,
  getAllOrganizationService,
  getOrganizationByIdService,
  deleteOrganizationService,
  createOrganizationAdminService,
  getOrganizationAnalyticsService
} from "./superAdminService.js";

// CREATE ORGANIZATION
export const createOrganization = async (req, res) => {
  try {
    const { name, email, phone, address, logo } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        status: false,
        message: "Missing required fields",
      });
    }

    const result = await createOrganizationService(
      name,
      email,
      phone,
      address,
      logo,
    );
    return res.status(201).json({
      success: true,
      message: "Organization Create Successfully",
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

// GET ALL ORGANIZATION
export const getAllOrganization = async (req, res) => {
  try {
    const result = await getAllOrganizationService();
    return res.status(201).json({
      success: true,
      message: "Organizations fetched Successfully",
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

// DELETE ORGANIZATION
export const deleteOrganization = async(req, res) => {
  try{
    const id = req.params.id;

    if(!id){
      return res.status(400).json({
        success: false,
        message: "Missing Organization Id",
      });
    };

    const result = await deleteOrganizationService(id);
    return res.status(201).json({
      success: true,
      message: "Organization Deleted Successfully",
      result,
    });

  }catch(err){
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
}

// CREATE ORGANIZATION ADMIN
export const createOrganizationAdmin = async (req, res) => {
  try {
    const organizationId = req.params.id;
    const { email, name = "User" } = req.body;
    const createdBy = req.user.id;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const result = await createOrganizationAdminService(
      organizationId,
      email,
      name,
      createdBy
    );

    return res.status(201).json({
      success: true,
      message: "Admin invited Successfully",
      result,
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
}

// GET ORGANIZATION ANALYTICS
export const getOrganizationAnalytics = async (req, res) => {
  try {
    const analytics = await getOrganizationAnalyticsService();

    return res.status(200).json({
      success: true,
      message: "Organization analytics fetched successfully",
      data: analytics,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};
