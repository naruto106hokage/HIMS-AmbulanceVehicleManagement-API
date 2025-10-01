import BookingType from '../models/Bookingtype.js';
import GenericQueries from './genericQueries.js';

const bookingTypeQueries = {
  getAllBookingTypes: () => GenericQueries.getAll(BookingType),
  getBookinngTypeById: (id) => GenericQueries.getById(BookingType, id),
};
export default bookingTypeQueries;
