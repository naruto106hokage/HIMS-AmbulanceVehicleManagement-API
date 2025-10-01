import Driver from '../models/Driver.js';
import { Sequelize } from 'sequelize';
import driverQueries from '../queries/driverQueries.js';
import helper from '../utils/helper.js';
import logMessages from '../static/logMessages.js';
import { paginateSequelize } from '../utils/pagination.js';
import consts from '../static/constants.js';
import Document from '../models/Document.js';
import documentQueries from '../queries/documentQueries.js';

export const createDriver = async (req) => {
  const snakeCaseData = helper.camelToSnake(req.body);
  
  // Validate required document IDs
  if (snakeCaseData.doc_ids) {
    const documentType = await documentQueries.getOne({
      where: {
        document_id: snakeCaseData.doc_ids[0]
      }
    });
    if (!documentType || documentType.document_type !== 'licenseCopy') {
      throw new Error(logMessages.DOCUMENT_LICENSE_REQUIRED);
    }
    const requiredDocType = documentType.document_type;
    const documentIds = Array.isArray(snakeCaseData.doc_ids) ? snakeCaseData.doc_ids : [snakeCaseData.doc_ids];
    
    // Check if we have documents for required types
    const existingDocuments = await Document.findAll({
      attributes: ['document_id', 'document_type'],
      where: {
        document_id: documentIds
      }
    });

    // Check if license copy is present
    const existingDocTypes = existingDocuments.map(doc => doc.document_type);
    if (!existingDocTypes.includes(requiredDocType)) {
      throw new Error(logMessages.DOCUMENT_LICENSE_MISSING);
    }

    // Validate that all provided document IDs exist
    if (existingDocuments.length !== documentIds.length) {
      const existingIds = existingDocuments.map(doc => doc.document_id);
      const invalidIds = documentIds.filter(id => !existingIds.includes(id));
      throw new Error(`${logMessages.DOCUMENT_INVALID_IDS}${invalidIds.join(', ')}`);
    }
  } else {
    throw new Error(logMessages.DOCUMENT_LICENSE_REQUIRED);
  }

  //Check if license number already exists
  const existingDriver = await driverQueries.getOne({
    where: {
      dl_number: snakeCaseData.dl_number
    }
  });

  if (existingDriver) {
    throw new Error(logMessages.DRIVER_LICENSE_EXISTS);
  }

  const driver = await driverQueries.create(snakeCaseData);

  return helper.convertSnakeToCamelDeep(driver.dataValues);
};

export const deleteDriver = async (req) => {
  const { id } = req.params;
  const driver = await driverQueries.getByPK(id);
  if (!driver) {
    return false; 
  }
  
  const where = {
    driver_id: parseInt(id),
  };
  await driverQueries.delete(where);
  return true;
};

export const getAllDrivers = async (req) => {
  const result = await paginateSequelize(Driver, {
    query: req.query,
    allowedFilters: Object.values(consts.driverFilterKeyMap),
    keyMap: consts.driverFilterKeyMap
  });

  result.rows = helper.convertSnakeToCamelDeep(result.rows);
  return result;
};

export const getDriverById = async (req) => {
  const { id } = req.params;
  const driver = await driverQueries.getByPK(id);
  if (!driver) return false;
  return helper.convertSnakeToCamelDeep(driver);
};

export const updateDriver = async (req) => {
  const { id } = req.params;
  const snakeCaseData = helper.camelToSnake(req.body);

  // Fetch existing record
  const existing = await driverQueries.getByPK(id);
  if (!existing) {
    return false;
  }

  // Validate document IDs if provided in the update data
  if (snakeCaseData.doc_ids && Array.isArray(snakeCaseData.doc_ids) && snakeCaseData.doc_ids.length > 0) {
    const documentIds = snakeCaseData.doc_ids;
    const count = await Document.count({
      where: {
        document_id: documentIds
      }
    });

    if (count !== documentIds.length) {
      // Find the invalid IDs for a more specific message
      const existingDocuments = await Document.findAll({
        attributes: ['document_id'],
        where: {
          document_id: documentIds
        }
      });
      const existingIds = existingDocuments.map(doc => doc.document_id);
      const invalidIds = documentIds.filter(id => !existingIds.includes(id));

      throw new Error(`${logMessages.DOCUMENT_INVALID_IDS}${invalidIds.join(', ')}`);
    }
  }

  // Check if license number is being updated and is already used
  if (
    snakeCaseData.dl_number &&
    snakeCaseData.dl_number !== existing.dl_number
  ) {
    const duplicate = await driverQueries.getOne({
      where: {
        dl_number: snakeCaseData.dl_number,
        driver_id: { [Sequelize.Op.ne]: id }
      }
    });

    if (duplicate) {
      throw new Error(logMessages.DRIVER_LICENSE_EXISTS);
    }
  }

  await driverQueries.update(
    { driver_id: id },
    snakeCaseData
  );

  const updatedDriver = await driverQueries.getByPK(id);
  return helper.convertSnakeToCamelDeep(updatedDriver);
};

