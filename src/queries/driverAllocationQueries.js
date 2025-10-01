import genericQueries from './genericQueries.js';
import DriverAllocation from '../models/DriverAllocation.js';
import Booking from '../models/Booking.js';
// Driver allocation operations

 const driverAllocationQueries = {
  createDriverAllocation: async (data) => await genericQueries.create(DriverAllocation, data),
  getAllocationByBookingId: async (bookingId) => await DriverAllocation.findOne({ where: { booking_id: bookingId } }),
  updateBookingAllocationId: async (bookingId, allocationId) => await genericQueries.update(Booking, { booking_id: bookingId }, { allocation_id: allocationId }),
  isVehicleAssociatedWithDriver: async (vehicleId, driverId) => {
    return await DriverAllocation.findOne({ where: { vehicle_id: vehicleId, driver_id: driverId } });
  },
}
export default driverAllocationQueries; 