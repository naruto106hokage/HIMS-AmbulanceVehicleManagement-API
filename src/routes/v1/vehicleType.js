import express from 'express';
import vehicleTypeController from '../../controllers/vehicleTypeController.js';

const router = express.Router();

// path - /v1/vehicleType
router.get('/', vehicleTypeController.getAllVehicleTypes);
router.get('/:id', vehicleTypeController.getVehicleTypeById);

export default router;
