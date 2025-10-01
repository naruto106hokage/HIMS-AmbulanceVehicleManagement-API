import { response } from '../static/response.js';
import logMessages from '../static/logMessages.js';
import consts from '../static/constants.js';
import helper from '../utils/helper.js';
import vehicleService from '../services/vehicleService.js';

const vehicleController = {
  createVehicle: async (req, res) => {
    try {
      const result = await vehicleService.createVehicle(req);
      const bc = helper.convertSnakeToCamelDeep(result.dataValues);
      return response.sendCreated(
        res,
        logMessages.VEHICLE_CREATED,
        consts.RES_CODES.CRE,
        bc
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  },

  getAllVehicles: async (req, res) => {
    try {
      const result = await vehicleService.getAllVehicle(req);
      return response.sendSuccess(
        res,
        logMessages.VEHICLE_LIST,
        consts.RES_CODES.OK,
        result
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  },
  getVehicleById: async (req, res) => {
    try {
      const result = await vehicleService.getVehicleById(req);
      if (!result) {
        return response.notFound(res, logMessages.VEHICLE_NOT_FOUND);
      }
      return response.sendSuccess(
        res,
        logMessages.VEHICLE_FETCHED,
        consts.RES_CODES.OK,
        result
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  },
  updateVehicle: async (req, res) => {
    try {
      const result = await vehicleService.updateVehicle(req);

      if (!result) {
        return response.notFound(res, logMessages.VEHICLE_NOT_FOUND);
      }

      return response.sendSuccess(
        res,
        logMessages.VEHICLE_UPDATED,
        consts.RES_CODES.OK
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  },
  deleteVehicle: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await vehicleService.deleteVehicle(id);
      if (!result) {
        return response.notFound(res, logMessages.VEHICLE_NOT_FOUND);
      }
      return response.sendSuccess(
        res,
        logMessages.VEHICLE_DELETED,
        consts.RES_CODES.OK
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  },
};
export default vehicleController;
