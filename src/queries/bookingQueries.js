import Booking from '../models/Booking.js';
import PatientTransportDetail from '../models/PatientTransportDetail.js';
import EquipmentMovementDetail from '../models/EquipmentMovementDetail.js';
import StaffMovementDetail from '../models/StaffMovementDetail.js';
import genericQueries from './genericQueries.js';

const bookingQueries = {
  createBooking: async (data) => await genericQueries.create(Booking, data),

  deleteBooking: async (where) => await genericQueries.delete(Booking, where),

  updateBooking: async (where, data) =>
    await genericQueries.update(Booking, where, data),

  getAllBookings: async (query) =>
    await genericQueries.getWithPagination(Booking, query),

  getBookingByPK: async (id) => await genericQueries.getById(Booking, id),

  getBookingById: async (where) => await genericQueries.getOne(Booking, where),

  // Detail table operations
  createPatientTransportDetail: async (data) => 
    await genericQueries.create(PatientTransportDetail, data),

  createEquipmentMovementDetail: async (data) => 
    await genericQueries.create(EquipmentMovementDetail, data),

  createStaffMovementDetail: async (data) => 
    await genericQueries.create(StaffMovementDetail, data),

  getPatientTransportDetail: async (bookingId) => 
    await PatientTransportDetail.findOne({ where: { booking_id: bookingId } }),

  getEquipmentMovementDetail: async (bookingId) => 
    await EquipmentMovementDetail.findOne({ where: { booking_id: bookingId } }),

  getStaffMovementDetail: async (bookingId) => 
    await StaffMovementDetail.findOne({ where: { booking_id: bookingId } }),

  updatePatientTransportDetail: async (bookingId, data) => 
    await genericQueries.update(PatientTransportDetail, { booking_id: bookingId }, data),

  updateEquipmentMovementDetail: async (bookingId, data) => 
    await genericQueries.update(EquipmentMovementDetail, { booking_id: bookingId }, data),

  updateStaffMovementDetail: async (bookingId, data) => 
    await genericQueries.update(StaffMovementDetail, { booking_id: bookingId }, data),
 
  // Get booking with all related details
  getBookingWithDetails: async (bookingId) => {
    // Only fetch the main booking record by PK (raw DB call)
    return await Booking.findByPk(bookingId);
  },
};

export default bookingQueries; 