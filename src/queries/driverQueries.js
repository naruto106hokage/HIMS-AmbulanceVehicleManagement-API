import Driver from '../models/Driver.js';
import genericQueries from './genericQueries.js';

const driverQueries = {
  create: async (data) => await genericQueries.create(Driver, data),

  delete: async (where) => await genericQueries.delete(Driver, where),

  update: async (where, data) => await genericQueries.update(Driver, where, data),

  getByPK: async (id) => await genericQueries.getById(Driver, id),

  getOne: async (query) => await genericQueries.getOne(Driver, query)
};

export default driverQueries;
