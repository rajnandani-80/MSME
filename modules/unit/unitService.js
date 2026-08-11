import Unit from "./unitModel.js";

import {
  createRecord,
  getAllRecords,
  updateRecord,
  deleteRecord,
} from "../../common/baseCrudService.js";

export const createUnitService = async (data) => {
  return createRecord(Unit, data, {
    $or: [
      {
        name: data.name,
        organizationId: data.organizationId,
        isDeleted: false,
      },
      {
        symbol: data.symbol,
        organizationId: data.organizationId,
        isDeleted: false,
      },
    ],
  });
};

export const getUnitsService = async (organizationId) => {
  return getAllRecords(Unit, organizationId);
};

export const updateUnitService = async (id, organizationId, data) => {
  return updateRecord(Unit, id, organizationId, data);
};

export const deleteUnitService = async (id, organizationId) => {
  return deleteRecord(Unit, id, organizationId);
};
