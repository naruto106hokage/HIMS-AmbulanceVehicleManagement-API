import { celebrate, Segments } from 'celebrate';
import Joi from 'joi';
import consts, { VALIDATION_KEYS as VK } from '../../static/constants.js';

const M = consts.VALIDATION_MESSAGES;

// Common booking fields
const commonBookingFields = {
  bookingTypeId: Joi.number().integer().required().messages({
    [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
    [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }).label('Booking Type ID'),

  hospitalId: Joi.number().integer().required().messages({
    [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
    [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }).label('Hospital ID'),

  hospitalName: Joi.string().max(255).required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }).label('Hospital Name'),

  requesterName: Joi.string().max(100).required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }).label('Requester Name'),

  requesterPhone: Joi.string().max(15).required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }).label('Requester Phone'),

  pickupLocation: Joi.string().required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }).label('Pickup Location'),

  dropLocation: Joi.string().required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }).label('Drop Location'),

  pickupDate: Joi.date().iso().required().messages({
    [VK.DATE_BASE]: M[VK.DATE_BASE],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }).label('Pickup Date'),

  pickupTime: Joi.string().pattern(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_PATTERN_BASE]: 'Pickup time must be in HH:MM format',
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }).label('Pickup Time'),

  priority: Joi.string().valid('low', 'medium', 'high', 'emergency').default('medium').messages({
    [VK.ANY_ONLY]: M[VK.ANY_ONLY],
  }).label('Priority'),
};

// Create Booking Validator
export const createBookingValidation = celebrate(
  {
    [Segments.BODY]: Joi.object({
      ...commonBookingFields,
      patientTransportDetail: Joi.when('bookingTypeId', {
        is: 1,
        then: Joi.object({
          patientName: Joi.string().max(100).required(),
          patientId: Joi.string().max(50).allow(null, ''),
          patientAge: Joi.number().integer().min(0).max(150).allow(null),
          patientGender: Joi.string().valid('male', 'female', 'other').allow(null),
          patientCondition: Joi.string().allow(null, ''),
          medicalRequirements: Joi.string().allow(null, ''),
          escortRequired: Joi.boolean().default(false),
          escortName: Joi.string().max(100).allow(null, ''),
          escortPhone: Joi.string().max(15).allow(null, ''),
          escortRelationship: Joi.string().max(50).allow(null, ''),
          wheelchairRequired: Joi.boolean().default(false),
          stretcherRequired: Joi.boolean().default(false),
          oxygenRequired: Joi.boolean().default(false),
          ventilatorRequired: Joi.boolean().default(false),
        }).required(),
        otherwise: Joi.forbidden(),
      }),
      equipmentMovementDetail: Joi.when('bookingTypeId', {
        is: 3,
        then: Joi.object({
          equipmentName: Joi.string().max(100).required(),
          equipmentId: Joi.string().max(50).allow(null, ''),
          equipmentType: Joi.string().max(100).allow(null, ''),
          quantity: Joi.number().integer().min(1).default(1),
          weight: Joi.number().precision(2).allow(null),
          dimensions: Joi.string().max(100).allow(null, ''),
          fragile: Joi.boolean().default(false),
          temperatureControlled: Joi.boolean().default(false),
          temperatureRange: Joi.string().max(50).allow(null, ''),
          specialHandlingRequired: Joi.boolean().default(false),
          specialHandlingInstructions: Joi.string().allow(null, ''),
          insuranceRequired: Joi.boolean().default(false),
          insuranceValue: Joi.number().precision(2).allow(null),
          responsiblePerson: Joi.string().max(100).allow(null, ''),
          responsiblePhone: Joi.string().max(15).allow(null, ''),
        }).required(),
        otherwise: Joi.forbidden(),
      }),
      staffMovementDetail: Joi.when('bookingTypeId', {
        is: 4,
        then: Joi.object({
          staffName: Joi.string().max(100).required(),
          staffId: Joi.string().max(50).allow(null, ''),
          staffDepartment: Joi.string().max(100).allow(null, ''),
          staffDesignation: Joi.string().max(100).allow(null, ''),
          staffPhone: Joi.string().max(15).allow(null, ''),
          staffEmail: Joi.string().max(150).allow(null, ''),
          numberOfStaff: Joi.number().integer().min(1).default(1),
          purposeOfTravel: Joi.string().allow(null, ''),
          travelType: Joi.string().valid('official', 'training', 'conference', 'emergency', 'other').allow(null, ''),
          returnTripRequired: Joi.boolean().default(false),
          returnDate: Joi.date().iso().allow(null),
          returnTime: Joi.string().pattern(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).allow(null, ''),
          accommodationRequired: Joi.boolean().default(false),
          accommodationDetails: Joi.string().allow(null, ''),
          mealRequired: Joi.boolean().default(false),
          mealPreferences: Joi.string().allow(null, ''),
          specialRequirements: Joi.string().allow(null, ''),
          authorizedBy: Joi.string().max(100).allow(null, ''),
          authorizationDate: Joi.date().iso().allow(null),
        }).required(),
        otherwise: Joi.forbidden(),
      }),
    }).unknown(true),
  },
  { abortEarly: false }
);

// Update Booking Validator
export const updateBookingValidation = celebrate(
  {
    [Segments.PARAMS]: Joi.object({
      id: Joi.number().integer().required().messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }),
    }),
    [Segments.BODY]: Joi.object(
      Object.fromEntries(
        Object.entries(commonBookingFields).map(([key, val]) => [key, val.optional()])
      )
    ).min(1).unknown(true),
  },
  { abortEarly: false }
);

// Get Booking by ID Validator
export const getBookingByIdValidation = celebrate(
  {
    [Segments.PARAMS]: Joi.object({
      id: Joi.number().integer().required().messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }),
    }),
  },
  { abortEarly: false }
);

// Get All Bookings Validator
export const getAllBookingsValidation = celebrate(
  {
    [Segments.QUERY]: Joi.object({
      page: Joi.number().integer().min(1).default(1).messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.NUMBER_MIN]: M[VK.NUMBER_MIN],
      }),
      limit: Joi.number().integer().min(1).max(100).default(10).messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.NUMBER_MIN]: M[VK.NUMBER_MIN],
        [VK.NUMBER_MAX]: M[VK.NUMBER_MAX],
      }),
      search: Joi.string().allow(''),
      status: Joi.string().valid('pending', 'confirmed', 'assigned', 'in_progress', 'completed', 'cancelled', 'no_show').allow(''),
      bookingTypeId: Joi.number().integer().allow(''),
      priority: Joi.string().valid('low', 'medium', 'high', 'emergency').allow(''),
      order: Joi.string().valid('asc', 'desc').default('desc').messages({
        [VK.ANY_ONLY]: M[VK.ANY_ONLY],
      }),
      orderBy: Joi.string().valid('createdAt', 'pickupDate', 'priority', 'status').default('createdAt').messages({
        [VK.ANY_ONLY]: M[VK.ANY_ONLY],
      }),
    }),
  },
  { abortEarly: false }
);

// Delete Booking Validator
export const deleteBookingValidation = celebrate(
  {
    [Segments.PARAMS]: Joi.object({
      id: Joi.number().integer().required().messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }),
    }),
  },
  { abortEarly: false }
);

// Update Booking Status Validator
export const updateBookingStatusValidation = celebrate(
  {
    [Segments.PARAMS]: Joi.object({
      id: Joi.number().integer().required().messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }),
    }),
    [Segments.BODY]: Joi.object({
      status: Joi.string().valid('pending', 'confirmed', 'assigned', 'in_progress', 'completed', 'cancelled', 'no_show').required().messages({
        [VK.ANY_ONLY]: M[VK.ANY_ONLY],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }),
      notes: Joi.string().allow(null, '').messages({
        [VK.STRING_BASE]: M[VK.STRING_BASE],
      }),
    }).unknown(true),
  },
  { abortEarly: false }
);

// Assign Vehicle and Driver Validator
export const assignVehicleAndDriverValidation = celebrate(
  {
    [Segments.PARAMS]: Joi.object({
      id: Joi.number().integer().required().messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }),
    }),
    [Segments.BODY]: Joi.object({
      vehicleId: Joi.number().integer().required().messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }),
      driverId: Joi.number().integer().required().messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }),
    }).unknown(true),
  },
  { abortEarly: false }
);

// Allocate Driver to Booking Validator
export const assignDriverToBookingValidation = celebrate(
  {
    [Segments.PARAMS]: Joi.object({
      id: Joi.number().integer().required().messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }),
    }),
    [Segments.BODY]: Joi.object({
      driverId: Joi.number().integer().required().messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }).label('Driver ID'),
      vehicleId: Joi.number().integer().optional().allow(null, '').messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
      }).label('Vehicle ID'),
      notes: Joi.string().max(500).optional().allow('', null).messages({
        [VK.STRING_BASE]: M[VK.STRING_BASE],
        [VK.STRING_MAX]: M[VK.STRING_MAX],
      }).label('Notes'),
    }).unknown(true),
  },
  { abortEarly: false }
); 