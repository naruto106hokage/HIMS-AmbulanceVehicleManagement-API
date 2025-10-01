import express from 'express';
import DriverController from '../../controllers/driverController.js';
import { createDriverValidation, updateDriverValidation, getDriverByIdValidation, getAllDriversValidation, deleteDriverValidation } from '../../utils/joi-validations/driver.js';
import upload from '../../utils/multer.js';

const router = express.Router();

// path - /v1/driver
router.post(
  '/',
  createDriverValidation,
  DriverController.createDriver
);

router.get(
  '/',
  getAllDriversValidation,
  DriverController.getAllDrivers
);

router.get(
  '/:id',
  getDriverByIdValidation,
  DriverController.getDriverById
);

router.put(
  '/:id',
  updateDriverValidation,
  DriverController.updateDriver
);

router.delete(
  '/:id',
  deleteDriverValidation,
  DriverController.deleteDriver
);

export default router;
