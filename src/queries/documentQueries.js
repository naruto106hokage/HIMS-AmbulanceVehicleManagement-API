import Document from '../models/Document.js';
import genericQueries from './genericQueries.js';

const documentQueries = {
  create: async (data) => await genericQueries.create(Document, data),

  delete: async (where) => await genericQueries.delete(Document, where),

  update: async (where, data) => await genericQueries.update(Document, where, data),

  getAll: async (query) => await genericQueries.getWithPagination(Document, query),

  getByPK: async (id) => await genericQueries.getById(Document, id),

  getOne: async (query) => await genericQueries.getOne(Document, query)
};

export default documentQueries; 