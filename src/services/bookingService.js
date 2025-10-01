import helper from '../utils/helper.js';
import consts from '../static/constants.js';
import { paginateSequelize } from '../utils/pagination.js';
import bookingQueries from '../queries/bookingQueries.js';
import Booking from '../models/Booking.js';
import BookingType from '../models/BookingType.js';
import Vehicle from '../models/Vehicle.js';
import Driver from '../models/Driver.js';
import { Sequelize } from 'sequelize';
import driverQueries from '../queries/driverQueries.js';
import vehicleQueries from '../queries/vehicleQueries.js';
import logMessages from '../static/logMessages.js';
import { sequelize } from '../models/index.js';
import driverAllocationQueries from '../queries/driverAllocationQueries.js';

const attributesInclude = [
  [Sequelize.col('BookingType.type_name'), 'booking_type_name'],
  [Sequelize.col('BookingType.type_code'), 'booking_type_code'],
  [Sequelize.col('Vehicle.vehicle_number'), 'vehicle_number'],
  [Sequelize.col('Vehicle.model'), 'vehicle_model'],
  [Sequelize.col('Driver.first_name'), 'driver_first_name'],
  [Sequelize.col('Driver.last_name'), 'driver_last_name'],
  [Sequelize.col('Driver.phone'), 'driver_phone'],
];

const include = [
  {
    model: BookingType,
    attributes: [],
  },
  {
    model: Vehicle,
    attributes: [],
  },
  {
    model: Driver,
    attributes: [],
  },
];

// Helper functions to build detail objects
function buildPatientTransportDetail(pd, bookingId) {
  return {
    booking_id: bookingId,
    patient_name: pd.patientName,
    patient_id: pd.patientId,
    patient_age: pd.patientAge,
    patient_gender: pd.patientGender,
    patient_condition: pd.patientCondition,
    medical_requirements: pd.medicalRequirements,
    escort_required: pd.escortRequired,
    escort_name: pd.escortName,
    escort_phone: pd.escortPhone,
    escort_relationship: pd.escortRelationship,
    wheelchair_required: pd.wheelchairRequired,
    stretcher_required: pd.stretcherRequired,
    oxygen_required: pd.oxygenRequired,
    ventilator_required: pd.ventilatorRequired
  };
}

function buildEquipmentMovementDetail(ed, bookingId) {
  return {
    booking_id: bookingId,
    equipment_name: ed.equipmentName,
    equipment_id: ed.equipmentId,
    equipment_type: ed.equipmentType,
    quantity: ed.quantity,
    weight: ed.weight,
    dimensions: ed.dimensions,
    fragile: ed.fragile,
    temperature_controlled: ed.temperatureControlled,
    temperature_range: ed.temperatureRange,
    special_handling_required: ed.specialHandlingRequired,
    special_handling_instructions: ed.specialHandlingInstructions,
    insurance_required: ed.insuranceRequired,
    insurance_value: ed.insuranceValue,
    responsible_person: ed.responsiblePerson,
    responsible_phone: ed.responsiblePhone
  };
}

function buildStaffMovementDetail(sd, bookingId) {
  return {
    booking_id: bookingId,
    staff_name: sd.staffName,
    staff_id: sd.staffId,
    staff_department: sd.staffDepartment,
    staff_designation: sd.staffDesignation,
    staff_phone: sd.staffPhone,
    staff_email: sd.staffEmail,
    number_of_staff: sd.numberOfStaff,
    purpose_of_travel: sd.purposeOfTravel,
    travel_type: sd.travelType,
    return_trip_required: sd.returnTripRequired,
    return_date: sd.returnDate,
    return_time: sd.returnTime,
    accommodation_required: sd.accommodationRequired,
    accommodation_details: sd.accommodationDetails,
    meal_required: sd.mealRequired,
    meal_preferences: sd.mealPreferences,
    special_requirements: sd.specialRequirements,
    authorized_by: sd.authorizedBy,
    authorization_date: sd.authorizationDate
  };
}

const bookingService = {
  createBooking: async (req) => {
    const transaction = await sequelize.transaction();
    try {
      const payload = helper.camelToSnake(req.body);

      // Generate unique booking number
      const bookingNumber = helper.generateBookingNumber();
      payload.booking_number = bookingNumber;

      // Set created_by from request (assuming user ID is available)
      payload.created_by = req.user?.id || 1; // Default to 1 if no user context

      // Create the main booking
      const booking = await bookingQueries.createBooking(payload, { transaction });

      // Create detail records based on booking type
      const bookingTypeId = payload.booking_type_id;

      // Patient Transport (booking_type_id = 1)
      if (bookingTypeId === 1 && req.body.patientTransportDetail) {
        const pd = req.body.patientTransportDetail;
        const patientDetail = buildPatientTransportDetail(pd, booking.booking_id);
        await bookingQueries.createPatientTransportDetail(patientDetail, { transaction });
      }

      // Equipment Movement (booking_type_id = 3)
      if (bookingTypeId === 3 && req.body.equipmentMovementDetail) {
        const ed = req.body.equipmentMovementDetail;
        const equipmentDetail = buildEquipmentMovementDetail(ed, booking.booking_id);
        await bookingQueries.createEquipmentMovementDetail(equipmentDetail, { transaction });
      }

      // Staff Transport (booking_type_id = 4)
      if (bookingTypeId === 4 && req.body.staffMovementDetail) {
        const sd = req.body.staffMovementDetail;
        const staffDetail = buildStaffMovementDetail(sd, booking.booking_id);
        await bookingQueries.createStaffMovementDetail(staffDetail, { transaction });
      }

      await transaction.commit();
      // Return the booking data directly without calling getBookingWithDetails
      return true;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },

  getAllBookings: async (req) => {
    const result = await paginateSequelize(Booking, {
      query: { ...req.query, orderBy: 'created_at' },
      allowedFilters: Object.values(consts.bookingFilterKeyMap),
      keyMap: consts.bookingFilterKeyMap,
      include,
    });
    result.rows = helper.convertSnakeToCamelDeep(result.rows);
    return result;
  },

  getBookingById: async (req) => {
    const { id } = req.params;
    const result = await bookingQueries.getBookingWithDetails(id);
    if (!result) return false;
    return helper.convertSnakeToCamelDeep(result);
  },

  updateBooking: async (req) => {
    const transaction = await sequelize.transaction();
    try {
      const { id } = req.params;
      const data = helper.camelToSnake(req.body);

      const exists = await bookingQueries.getBookingByPK(id, { transaction });
      if (!exists) {
        return false;
      }

      // Update main booking
      await bookingQueries.updateBooking({ booking_id: id }, data, { transaction });

      // Update detail records if provided
      const bookingTypeId = data.booking_type_id;

      // Update Patient Transport Detail
      if (bookingTypeId === 1 && req.body.patientTransportDetail) {
        const pd = req.body.patientTransportDetail;
        const patientDetail = buildPatientTransportDetail(pd, id);
        await bookingQueries.updatePatientTransportDetail(id, patientDetail, { transaction });
      }

      // Update Equipment Movement Detail
      if (bookingTypeId === 3 && req.body.equipmentMovementDetail) {
        const ed = req.body.equipmentMovementDetail;
        const equipmentDetail = buildEquipmentMovementDetail(ed, id);
        await bookingQueries.updateEquipmentMovementDetail(id, equipmentDetail, { transaction });
      }

      // Update Staff Movement Detail
      if (bookingTypeId === 4 && req.body.staffMovementDetail) {
        const sd = req.body.staffMovementDetail;
        const staffDetail = buildStaffMovementDetail(sd, id);
        await bookingQueries.updateStaffMovementDetail(id, staffDetail, { transaction });
      }

      await transaction.commit();
      return true;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },

  deleteBooking: async (id) => {
    const exists = await bookingQueries.getBookingByPK(id);
    if (!exists) return false;
    await bookingQueries.deleteBooking({ booking_id: id });
    return true;
  },

  assignDriverToBooking: async (bookingId, { driverId, vehicleId, notes, userId }) => {
    const transaction = await sequelize.transaction();
    try {
      const booking = await bookingQueries.getBookingById({ booking_id: bookingId, status: 'pending' });
      if (!booking) {
        return false;
      }
      // 2. Check driver exists
      const driver = await driverQueries.getByPK(driverId);
      if (!driver) {
        throw new Error(logMessages.DRIVER_NOT_FOUND);
      }
      // 3. Check vehicle exists (if provided)
      if (vehicleId) {
        const vehicle = await vehicleQueries.getVehicleByPK(vehicleId);
        if (!vehicle) {
          throw new Error(logMessages.VEHICLE_NOT_FOUND);
        }
        // Check if vehicle is associated with driver
        const isAssociated = await driverAllocationQueries.isVehicleAssociatedWithDriver(vehicleId, driverId);
        if (!isAssociated) {
          throw new Error(logMessages.VEHICLE_NOT_ASSOCIATED_WITH_DRIVER);
        }
      }
      // 4. Create allocation
      const allocation = await driverAllocationQueries.createDriverAllocation({
        booking_id: bookingId,
        driver_id: driverId,
        vehicle_id: vehicleId,
        allocated_by: userId || 1,
        allocated_at: new Date(),
        notes: notes || null
      }, { transaction });

      await Promise.all([
        driverAllocationQueries.updateBookingAllocationId(bookingId, allocation.allocation_id, { transaction }),
        bookingQueries.updateBooking({ booking_id: bookingId }, { status: 'assigned' }, { transaction })
      ]);
      // 6. Commit and return allocation only
      await transaction.commit();
      return { allocation };
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
};

export default bookingService; 