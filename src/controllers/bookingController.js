import { response } from '../static/response.js';
import logMessages from '../static/logMessages.js';
import consts from '../static/constants.js';
import helper from '../utils/helper.js';
import bookingService from '../services/bookingService.js';
import logger from '../utils/logger.js';

const bookingController = {
  createBooking: async (req, res) => {
    try {
      const result = await bookingService.createBooking(req);
      const booking = helper.convertSnakeToCamelDeep(result.dataValues);
      return response.sendCreated(
        res,
        logMessages.BOOKING_CREATED,
        consts.RES_CODES.CRE,
        booking
      );
    } catch (error) {
      logger.error(logMessages.BOOKING_CREATION_FAILED, error);
      return response.serverError(res, error.message);
    }
  },

  getAllBookings: async (req, res) => {
    try {
      const result = await bookingService.getAllBookings(req);
      return response.sendSuccess(
        res,
        logMessages.BOOKING_LIST,
        consts.RES_CODES.OK,
        result
      );
    } catch (error) {
      logger.error(logMessages.BOOKING_FETCH_FAILED, error);
      return response.serverError(res, error.message);
    }
  },

  getBookingById: async (req, res) => {
    try {
      const result = await bookingService.getBookingById(req);
      if (!result) {
        return response.notFound(res, logMessages.BOOKING_NOT_FOUND);
      }
      return response.sendSuccess(
        res,
        logMessages.BOOKING_FETCHED,
        consts.RES_CODES.OK,
        result
      );
    } catch (error) {
      logger.error(logMessages.BOOKING_FETCH_FAILED, error);
      return response.serverError(res, error.message);
    }
  },

  updateBooking: async (req, res) => {
    try {
      const result = await bookingService.updateBooking(req);

      if (!result) {
        return response.notFound(res, logMessages.BOOKING_NOT_FOUND);
      }

      return response.sendSuccess(
        res,
        logMessages.BOOKING_UPDATED,
        consts.RES_CODES.OK
      );
    } catch (error) {
      logger.error(logMessages.BOOKING_UPDATE_FAILED, error);
      return response.serverError(res, error.message);
    }
  },

  deleteBooking: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await bookingService.deleteBooking(id);
      if (!result) {
        return response.notFound(res, logMessages.BOOKING_NOT_FOUND);
      }
      return response.sendSuccess(
        res,
        logMessages.BOOKING_DELETED,
        consts.RES_CODES.OK
      );
    } catch (error) {
      logger.error(logMessages.BOOKING_DELETE_FAILED, error);
      return response.serverError(res, error.message);
    }
  },

  assignDriverToBooking: async (req, res) => {
    try {
      const bookingId = req.params.id;
      const { driverId, vehicleId, notes } = req.body;
      const userId = req.user?.id || 1;
      const result = await bookingService.assignDriverToBooking(bookingId, { driverId, vehicleId, notes, userId });
      return response.sendSuccess(
        res,
        logMessages.DRIVER_ALLOCATED,
        consts.RES_CODES.OK,
        result
      );
    } catch (error) {
      logger.error(logMessages.DRIVER_ALLOCATION_FAILED, error);
      return response.serverError(res, error.message);
    }
  },
};

export default bookingController; 