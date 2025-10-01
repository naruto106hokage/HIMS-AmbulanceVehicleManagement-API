import vehicleTypeQueries from '../queries/vehicleTypeQueries.js';
import helper from '../utils/helper.js';

const vehicleTypeService = {
  getAllVehicleTypes: async () => {
    const result = await vehicleTypeQueries.getAllVehicleTypes();
    return helper.convertSnakeToCamelDeep(result);
  },

  getVehicleTypeById: async (req) => {
    const { id } = req.params;
    const result = await vehicleTypeQueries.getVehicleTypeById(id);
    return helper.convertSnakeToCamelDeep(result);
  },
};
export default vehicleTypeService;
