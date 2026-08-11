import VendorOffer from "./vendorOfferModel.js";
import Product from "../product/productModel.js";
import Vendor from "../vendor/vendorModel.js";

export const createVendorOfferService = async ({
  productId,
  price,
  currency,
  moq,
  leadTimeDays,
  organizationId,
  vendorId,
  createdBy,
}) => {

  const product = await Product.findOne({
    _id: productId,
    organizationId,
    isDeleted: false,
  });

  if (!product) {
    throw new Error("Product not found.");
  }

  const vendor = await Vendor.findOne({
    _id: vendorId,
    organizationId,
    isDeleted: false,
  });

  if (!vendor) {
    throw new Error("Vendor not found.");
  }

  const exists = await VendorOffer.findOne({
    vendorId,
    productId,
    isDeleted: false,
  });

  if (exists) {
    throw new Error(
      "Offer already exists for this product."
    );
  }

  return await VendorOffer.create({
    organizationId,
    vendorId,
    productId,
    price,
    currency,
    moq,
    leadTimeDays,
    createdBy,
  });

};

export const getVendorOffersService = async (
  organizationId,
  productId,
  status
) => {

  const filter = {
    organizationId,
    isDeleted: false,
  };

  if (productId) {
    filter.productId = productId;
  }

  if (status) {
    filter.status = status;
  }

  return await VendorOffer.find(filter)
    .populate("vendorId", "companyName")
    .populate("productId", "name")
    .sort({ price: 1 });

};

export const approveVendorOfferService = async (
  id,
  organizationId,
  status
) => {

  const offer = await VendorOffer.findOne({
    _id: id,
    organizationId,
    isDeleted: false,
  });

  if (!offer) {
    throw new Error("Offer not found.");
  }

  offer.status = status;

  await offer.save();

  return offer;

};

export const updateVendorOfferService = async (
  id,
  vendorId,
  organizationId,
  data
) => {

  const offer = await VendorOffer.findOne({
    _id: id,
    vendorId,
    organizationId,
    isDeleted: false,
  });

  if (!offer) {
    throw new Error("Offer not found.");
  }

  Object.assign(offer, data);

  offer.status = "PENDING_APPROVAL";

  await offer.save();

  return offer;

};