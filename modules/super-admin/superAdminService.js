import organizationModel from "../organization/organizationModel.js";
import User from "../user/userModel.js";

import { createInviteService } from "../invite/inviteService.js"; 


// Create Organization
export const createOrganizationService = async (name, email, phone, address, logo) => {
  try {
    const existingOrg = await organizationModel.findOne({email});

    if(existingOrg){
        throw new Error("Email already exists");
    }

    const org = await organizationModel.create({
        name,
        email,
        phone,
        address,
        logo
    })

    return {
        organization: org
    }

  } catch (err) {
    console.log(`Register User Error: ${err}`);
    throw err;
  }
};

// Get All Organizations
export const getAllOrganizationService = async() => {
  try{
    const data = await organizationModel.find({});

    if (data.length === 0) {
    throw new Error("No organizations found");
}

    return {
        organization: data
    }


  }catch(err){
    console.log(`Get all Organization : ${err}`);
    throw err;
  }
}

// Get Organization By Id
export const getOrganizationByIdService = async(id) => {
  try{

    const data = await organizationModel.findById(id);

    if(!data){
      throw new Error('No organization found');
    }

    return {
      organization: data
    }

  }catch(err){
    console.log(`Get Organization by Id : ${err}`);
    throw err;
  }
}

// Delete Organization
export const  deleteOrganizationService = async( id ) => {
  try{
    const data = await organizationModel.findByIdAndDelete(id);

    if (!data) {
    throw new Error("No organization found");
}

    return {
      organization: data,
    };
  }catch(err){
    console.log("Delete Organization:",err);
    throw err;
  }
}

// Create Organization Admin
export const createOrganizationAdminService = async (
  organizationId,
  email,
  name,
  createdBy
) => {
  try {
    const existingOrg = await organizationModel.findById(organizationId);

    if (!existingOrg) {
      throw new Error("Organization not found");
    }

    return await createInviteService({
      name,
      email,
      role: "ORGANIZATION_ADMIN",
      organizationId,
      createdBy,
    });
    
  } catch (err) {
    console.log("Create Organization Admin & send Invite:", err);
    throw err;
  }
};

// Get Organization Analytics
export const getOrganizationAnalyticsService = async () => {
  const [
    totalOrganizations,
    activeOrganizations,
    inactiveOrganizations,
    totalOrganizationAdmins,
  ] = await Promise.all([
    organizationModel.countDocuments(),
    organizationModel.countDocuments({ status: "ACTIVE" }),
    organizationModel.countDocuments({ status: "INACTIVE" }),
    User.countDocuments({ role: "ORGANIZATION_ADMIN" }),
  ]);

  return {
    totalOrganizations,
    activeOrganizations,
    inactiveOrganizations,
    totalOrganizationAdmins,
  };
};