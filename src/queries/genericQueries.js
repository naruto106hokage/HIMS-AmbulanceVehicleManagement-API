const genericQueries = {
  // Create a new record
  create: async (model, data) => {
    try {
      return await model.create(data);
    } catch (error) {
      throw error;
    }
  },

  // Get one record
  getOne: async (model, query) => {
    try {
      return await model.findOne(query);
    } catch (error) {
      throw error;
    }
  },
  
  // Get all records
  getAll: async (model) => {
    try {
      return await model.findAll({ raw: true });
    } catch (error) {
      throw error;
    }
  },

  // Get a record by ID
  getById: async (model, id, ) => {
    try {
      return await model.findByPk(id, { raw: true });
    } catch (error) {
      throw error;
    }
  },

  // Update a record by ID
  update: async (model, where, data) => {
    try {
      return await model.update(data, {
        where,
      });
    } catch (error) {
      throw error;
    }
  },

  // Delete a record by ID
  delete: async (model, where) => {
    try {
      return await model.destroy({
        where,
      });
    } catch (error) {
      throw error;
    }
  },

 // Get records with pagination
  getWithPagination: async (model, query) => {
    try {
      return await model.findAndCountAll(query);
    } catch (error) {
      throw error;
    }
  },
};

export default genericQueries;
