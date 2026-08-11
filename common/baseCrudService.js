
// Create a new record in the database, ensuring no duplicates exist based on the provided query.
export const createRecord = async (
  Model,
  data,
  duplicateQuery
) => {

  const exists = await Model.findOne(duplicateQuery);

  if (exists) {
    throw new Error("Record already exists.");
  }

  return await Model.create(data);

};

// Get all records from the database for a specific organization, filtering out deleted records.
export const getAllRecords = async (
  Model,
  organizationId
) => {

  return await Model.find({
    organizationId,
    isDeleted: false,
  });

};


// Update a specific record in the database, ensuring it exists and belongs to the specified organization.
export const updateRecord = async (
  Model,
  id,
  organizationId,
  data
) => {

  const record = await Model.findOne({
    _id: id,
    organizationId,
    isDeleted: false,
  });

  if (!record) {
    throw new Error("Record not found.");
  }

  Object.assign(record, data);

  return await record.save();

};

// Delete a specific record in the database by marking it as deleted, ensuring it exists and belongs to the specified organization.
export const deleteRecord = async (
  Model,
  id,
  organizationId
) => {

  const record = await Model.findOne({
    _id: id,
    organizationId,
    isDeleted: false,
  });

  if (!record) {
    throw new Error("Record not found.");
  }

  record.isDeleted = true;

  await record.save();

};