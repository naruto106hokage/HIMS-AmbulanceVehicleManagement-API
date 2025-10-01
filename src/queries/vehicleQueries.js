import Vehicle from '../models/Vehicle.js';
import genericQueries from './genericQueries.js';

const vehicleQueries = {
  createVehicle: async (data) => await genericQueries.create(Vehicle, data),

  deleteVehicle: async (where) => await genericQueries.delete(Vehicle, where),

  updateVehicle: async (where, data) =>
    await genericQueries.update(Vehicle, where, data),

  getAllVehicle: async (query) =>
    await genericQueries.getWithPagination(Vehicle, query),

  getVehicleByPK: async (id) => await genericQueries.getById(Vehicle, id),

  getVehicleById: async (where) => await genericQueries.getOne(Vehicle, where),
};

export default vehicleQueries;
