import {
  createVendorOfferService,
  getVendorOffersService,
  approveVendorOfferService,
  updateVendorOfferService,
} from "./vendorOfferService.js";

export const createVendorOffer = async (req, res) => {
  try {
    console.log(req.user);
    const offer = await createVendorOfferService({
      ...req.body,
      organizationId: req.user.organizationId,
      vendorId: req.user.vendorId,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Offer submitted successfully.",
      data: offer,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getVendorOffers = async (req, res) => {
  try {
    const offers = await getVendorOffersService(
      req.user.organizationId,
      req.query.productId,
      req.query.status,
    );

    return res.status(200).json({
      success: true,
      data: offers,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const approveVendorOffer = async (req, res) => {
  try {
    const offer = await approveVendorOfferService(
      req.params.id,
      req.user.organizationId,
      req.body.status,
    );

    return res.status(200).json({
      success: true,
      message: "Offer updated successfully.",
      data: offer,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateVendorOffer = async (req, res) => {
  try {
    const offer = await updateVendorOfferService(
      req.params.id,
      req.user.vendorId,
      req.user.organizationId,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: "Offer updated successfully.",
      data: offer,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
