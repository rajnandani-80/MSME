import {
  createVendorService,
  getVendorsService,
  getVendorByIdService,
  updateVendorStatusService,
  updateVendorProfileService,
} from "./vendorService.js";

export const createVendor = async (req, res) => {
  try {
    const vendor = await createVendorService({
      ...req.body,
      organizationId: req.user.organizationId,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Vendor created and invitation sent successfully.",
      vendor,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getVendors = async (req, res) => {
  try {
    const vendors = await getVendorsService(req.user.organizationId);

    return res.status(200).json({
      success: true,
      vendors,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getVendorById = async (req, res) => {
  try {
    let vendor;

    // Vendor can only access their own profile
    if (req.user.role === "VENDOR") {
      vendor = await getVendorByIdService(
        req.user.vendorId,
        req.user.organizationId
      );
    } else {
      vendor = await getVendorByIdService(
        req.params.id,
        req.user.organizationId
      );
    }

    return res.status(200).json({
      success: true,
      vendor,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateVendorStatus = async (req, res) => {
  try {
    const vendor = await updateVendorStatusService(
      req.params.id,
      req.user.organizationId,
      req.body.status
    );

    return res.status(200).json({
      success: true,
      message: "Vendor status updated successfully.",
      vendor,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateVendorProfile = async (req, res) => {
  try {
    const vendor = await updateVendorProfileService(
      req.user.vendorId,
      req.user.organizationId,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Vendor profile updated successfully.",
      vendor,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};