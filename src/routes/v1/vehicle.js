import express from 'express';
import vehicleController from '../../controllers/vehicleController.js';
import vehicleValidator from '../../utils/joi-validations/vehicle.js';

const router = express.Router();
//path v1/vehicle
// create
router.post(
  '/',
  vehicleValidator.createVehicle,
  vehicleController.createVehicle
);
//get All
router.get(
  '/',
  vehicleValidator.getAllVehicles,
  vehicleController.getAllVehicles
);
//get a single vehicle
router.get(
  '/:id',
  vehicleValidator.getVehicleById,
  vehicleController.getVehicleById
);
//update a vehicle
router.put(
  '/:id',
  vehicleValidator.updateVehicle,
  vehicleController.updateVehicle
);
//delete a vehicle
router.delete(
  '/:id',
  vehicleValidator.getVehicleById,
  vehicleController.deleteVehicle
);
export default router;
