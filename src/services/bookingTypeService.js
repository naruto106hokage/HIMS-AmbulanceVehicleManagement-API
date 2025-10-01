import bookingTypeQueries from '../queries/bookingTypeQueries.js';
import helper from '../utils/helper.js';

const bookingTypeService = {
  getAllBookingTypes: async () => {
    const result = await bookingTypeQueries.getAllBookingTypes();
    return helper.convertSnakeToCamelDeep(result);
  },

  getBookingTypeById: async (req) => {
    const { id } = req.params;
    const result = await bookingTypeQueries.getBookinngTypeById(id);
    return helper.convertSnakeToCamelDeep(result);
  },
};
export default bookingTypeService;
