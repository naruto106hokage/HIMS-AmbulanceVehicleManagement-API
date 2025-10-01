import * as DriverService from '../services/driverService.js';
import consts from '../static/constants.js';
import logMessages from '../static/logMessages.js';
import { response } from '../static/response.js';
import logger from '../utils/logger.js';

const createDriver = async (req, res) => {
  try {
    const result = await DriverService.createDriver(req);
    return response.sendCreated(res, logMessages.DRIVER_CREATED, consts.RES_CODES.CRE, result);
  } catch (err) {
    logger.error(logMessages.DRIVER_CREATION_FAILED, err);
    if (err.message === logMessages.DRIVER_LICENSE_EXISTS) {
      return response.sendFailure(res, err.message, consts.RES_CODES.BAD);
    }
    return response.serverError(res, err.message, consts.RES_CODES.SERVER_ERROR);
  }
};

const deleteDriver = async (req, res) => {
  try {
    const deleted = await DriverService.deleteDriver(req);
    if (!deleted) {
      return response.notFound(res, logMessages.DRIVER_NOT_FOUND);
    }
    return response.sendSuccess(res, logMessages.DRIVER_DELETED, consts.RES_CODES.OK);
  } catch (err) {
    logger.error(logMessages.DRIVER_DELETE_FAILED, err);
    if (err.message === logMessages.DRIVER_NOT_FOUND) {
      return response.notFound(res, err.message);
    }
    return response.serverError(res, err.message, consts.RES_CODES.SERVER_ERROR);
  }
};

 const getAllDrivers = async (req, res) => {
  try {
    const drivers = await DriverService.getAllDrivers(req.query);
    return response.sendSuccess(res, logMessages.DRIVERS_FETCHED_ALL, consts.RES_CODES.OK, drivers);
  } catch (err) {
    logger.error(logMessages.DRIVER_FETCH_FAILED, err);
    return response.serverError(res, err.message, consts.RES_CODES.SERVER_ERROR);
  }
};

 const getDriverById = async (req, res) => {
  try {
    const driver = await DriverService.getDriverById(req);
    
    if (!driver) {
      return response.notFound(res, logMessages.DRIVER_NOT_FOUND);
    }

    return response.sendSuccess(res, logMessages.DRIVER_FETCHED, consts.RES_CODES.OK, driver);
  } catch (err) {
    logger.error(logMessages.DRIVER_FETCH_FAILED, err);
    return response.serverError(res, err.message, consts.RES_CODES.SERVER_ERROR);
  }
};

 const updateDriver = async (req, res) => {
  try {
    const updatedDriver = await DriverService.updateDriver(req, req.body);
    if (!updatedDriver) {
      return response.notFound(res, logMessages.DRIVER_NOT_FOUND);
    }
    return response.sendSuccess(res, logMessages.DRIVER_UPDATED, consts.RES_CODES.OK, updatedDriver);
  } catch (err) {
    logger.error(logMessages.DRIVER_UPDATE_FAILED, err);
    if (err.message === logMessages.DRIVER_LICENSE_EXISTS) {
      return response.sendFailure(res, err.message, consts.RES_CODES.BAD);
    }
    return response.serverError(res, err.message, consts.RES_CODES.SERVER_ERROR);
  }
};

export default {
  createDriver,
  deleteDriver,
  getAllDrivers,
  getDriverById,
  updateDriver,
};

