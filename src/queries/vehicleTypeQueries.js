import VehicleType from '../models/VehicleType.js';
import GenericQueries from './genericQueries.js';

const vehicleTypeQueries = {
  getAllVehicleTypes: () => GenericQueries.getAll(VehicleType),
  getVehicleTypeById: (id) => GenericQueries.getById(VehicleType, id),
};
export default vehicleTypeQueries;
