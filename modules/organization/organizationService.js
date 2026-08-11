import organizationModel from "./organizationModel.js";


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

// Update Organization
export const updateOrganizationService = async (
  id,
  name,
  phone,
  address,
  logo,
) => {
  try {
    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (phone !== undefined) updateData.phone = phone;
    if (address !== undefined) updateData.address = address;
    if (logo !== undefined) updateData.logo = logo;
    
    const organization = await organizationModel.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!organization) {
      throw new Error("No organization found");
    }

    return {
      organization: organization,
    };
  } catch (err) {
    console.log(`Update Organization: ${err}`);
    throw err;
  }
};

