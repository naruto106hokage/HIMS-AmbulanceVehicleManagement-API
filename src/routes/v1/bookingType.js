import express from 'express';
import bookingTypeController from '../../controllers/bookingTypeController.js';

const router = express.Router();

// path - /v1/bookingType
router.get('/', bookingTypeController.getAllBookingTypes);
router.get('/:id', bookingTypeController.getBookingTypeById);

export default router;
