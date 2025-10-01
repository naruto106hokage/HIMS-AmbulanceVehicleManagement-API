import helper from '../utils/helper.js';
import consts from '../static/constants.js';
import { paginateSequelize } from '../utils/pagination.js';
import vehicleQueries from '../queries/vehicleQueries.js';
import Vehicle from '../models/Vehicle.js';
import VehicleType from '../models/VehicleType.js';
import { Sequelize } from 'sequelize';
const attributesInclude = [
  [Sequelize.col('VehicleType.vehicle_type_name'), 'vehicle_type_name'],
  [Sequelize.col('VehicleType.vehicle_type_code'), 'vehicle_type_code'],
];

const include = [
  {
    model: VehicleType,
    attributes: [],  
  },
];
const vehicleService = {
  createVehicle: async (req) => {
    const payload = helper.camelToSnake(req.body);
    const result = await vehicleQueries.createVehicle(payload);

    return helper.convertSnakeToCamelDeep(result.dataValues);
  },

  getAllVehicle: async (req) => {
    const result = await paginateSequelize(Vehicle, {
      query: { ...req.query, orderBy: 'created_at' },
      allowedFilters: Object.values(consts.vehicleFilterKeyMap),
      keyMap: consts.vehicleFilterKeyMap,
      attributes:{
        include: attributesInclude,
      },
      include,
    });
    result.rows = helper.convertSnakeToCamelDeep(result.rows);
    return result;
  },

  getVehicleById: async (req) => {
    const { id } = req.params;
    const result = await vehicleQueries.getVehicleByPK(id);
    if (!result) return false;
    return helper.convertSnakeToCamelDeep(result);
  },
  updateVehicle: async (req) => {
    const { id } = req.params;
    const data = helper.camelToSnake(req.body);

    const exists = await vehicleQueries.getVehicleByPK(id);
    if (!exists) return false;

    await vehicleQueries.updateVehicle({vehicle_id:id}, data);
    return true;
  },

  deleteVehicle: async (id) => {
    const exists = await vehicleQueries.getVehicleByPK(id);
    if (!exists) return false;
    await vehicleQueries.deleteVehicle({vehicle_id:id});
    return true;
  },
};

export default vehicleService;
