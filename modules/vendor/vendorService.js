import Vendor from "./vendorModel.js";
import { createInviteService } from "../invite/inviteService.js";

export const createVendorService = async ({
  companyName,
  contactPerson,
  email,
  phone,
  gstNumber,
  address,
  organizationId,
  createdBy,
}) => {

  const exists = await Vendor.findOne({
    email,
    organizationId,
    isDeleted: false,
  });

  if (exists) {
    throw new Error("Vendor already exists.");
  }

  const vendor = await Vendor.create({
    companyName,
    contactPerson,
    email,
    phone,
    gstNumber,
    address,
    organizationId,
    createdBy,
  });

  const invite = await createInviteService({
    name: contactPerson,
    email,
    role: "VENDOR",
    organizationId,
    createdBy,
    vendorId: vendor._id,
  });

  return {
    vendor,
    invite,
  };

};

export const getVendorsService = async (organizationId) => {

  return Vendor.find({
    organizationId,
    isDeleted: false,
  });

};

export const getVendorByIdService = async (
  id,
  organizationId
) => {

  const vendor = await Vendor.findOne({
    _id: id,
    organizationId,
    isDeleted: false,
  });

  if (!vendor) {
    throw new Error("Vendor not found.");
  }

  return vendor;

};

export const updateVendorStatusService = async (
  id,
  organizationId,
  status
) => {

  const vendor = await Vendor.findOne({
    _id: id,
    organizationId,
    isDeleted: false,
  });

  if (!vendor) {
    throw new Error("Vendor not found.");
  }

  vendor.status = status;

  await vendor.save();

  return vendor;

};

export const updateVendorProfileService = async (
  id,
  organizationId,
  data
) => {

  const vendor = await Vendor.findOne({
    _id: id,
    organizationId,
    isDeleted: false,
  });

  if (!vendor) {
    throw new Error("Vendor not found.");
  }

  Object.assign(vendor, data);

  await vendor.save();

  return vendor;

};