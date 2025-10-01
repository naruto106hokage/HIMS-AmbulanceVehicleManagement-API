import { response } from '../static/response.js';
import logMessages from '../static/logMessages.js';
import consts from '../static/constants.js';
import vehicleTypeService from '../services/vehicleTypeService.js';

const vehicleTypeController = {
  getAllVehicleTypes: async (req, res) => {
    try {
      const result = await vehicleTypeService.getAllVehicleTypes();
      return response.sendSuccess(
        res,
        logMessages.VEHICLE_TYPE_LIST,
        consts.RES_CODES.OK,
        result
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  },
  getVehicleTypeById: async (req, res) => {
    try {
      const result = await vehicleTypeService.getVehicleTypeById(req);
      if (!result) {
        return response.notFound(res, logMessages.VEHICLE_TYPE_NOT_FOUND);
      }
      return response.sendSuccess(
        res,
        logMessages.VEHICLE_TYPE_FETCHED,
        consts.RES_CODES.OK,
        result
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  },
};

export default vehicleTypeController;
