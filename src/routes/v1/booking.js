import express from 'express';
import bookingController from '../../controllers/bookingController.js';
import {
  createBookingValidation,
  updateBookingValidation,
  getBookingByIdValidation,
  getAllBookingsValidation,
  deleteBookingValidation,
  updateBookingStatusValidation,
  assignVehicleAndDriverValidation,
  assignDriverToBookingValidation,
} from '../../utils/joi-validations/booking.js';

const router = express.Router();

// path - /v1/booking

// Create new booking
router.post(
  '/',
  createBookingValidation,
  bookingController.createBooking
);

// Get all bookings with pagination and filters
router.get(
  '/',
  getAllBookingsValidation,
  bookingController.getAllBookings
);

// Get booking by ID
router.get(
  '/:id',
  getBookingByIdValidation,
  bookingController.getBookingById
);

// Update booking
router.put(
  '/:id',
  updateBookingValidation,
  bookingController.updateBooking
);

// Delete booking
router.delete(
  '/:id',
  deleteBookingValidation,
  bookingController.deleteBooking
);

// Assign driver to booking
router.post(
  '/:id/assign-driver',
  assignDriverToBookingValidation,
  bookingController.assignDriverToBooking
);

export default router; 