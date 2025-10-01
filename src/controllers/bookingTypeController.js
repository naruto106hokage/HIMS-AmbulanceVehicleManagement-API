import { response } from '../static/response.js';
import logMessages from '../static/logMessages.js';
import consts from '../static/constants.js';
import bookingTypeService from '../services/bookingTYpeService.js';

const bookingTypeController = {
  getAllBookingTypes: async (req, res) => {
    try {
      const result = await bookingTypeService.getAllBookingTypes();
      return response.sendSuccess(
        res,
        logMessages.BOOKING_TYPE_LIST,
        consts.RES_CODES.OK,
        result
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  },
  getBookingTypeById: async (req, res) => {
    try {
      const result = await bookingTypeService.getBookingTypeById(req);
      if (!result) {
        return response.notFound(res, logMessages.BOOKING_TYPE_NOT_FOUND);
      }
      return response.sendSuccess(
        res,
        logMessages.BOOKING_TYPE_FETCHED,
        consts.RES_CODES.OK,
        result
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  },
};

export default bookingTypeController;
