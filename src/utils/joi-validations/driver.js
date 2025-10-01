import { celebrate, Segments } from 'celebrate';
import Joi from 'joi';
import consts, { VALIDATION_KEYS as VK } from '../../static/constants.js';

const M = consts.VALIDATION_MESSAGES;

const commonFields = {
  firstName: Joi.string().max(100).required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }),
  lastName: Joi.string().max(100).required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }),
  email: Joi.string().email().max(150).allow(null, '').messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
  }),
  phone: Joi.string().max(15).required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }),
  dateOfBirth: Joi.date().allow(null, '').messages({
    [VK.DATE_BASE]: M[VK.DATE_BASE],
  }),
  emergencyContact: Joi.string().max(20).allow(null, '').messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
  }),
  address: Joi.string().required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }),
  dlNumber: Joi.string().required().max(50).messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }),
  dlClass: Joi.string().valid('Commercial', 'Heavy Vehicle', 'Light Vehicle', 'Motorcycle', 'Passenger', 'Hazmat').required().messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.ANY_ONLY]: M[VK.ANY_ONLY],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }),
  dlExpiryDate: Joi.date().required().messages({
    [VK.DATE_BASE]: M[VK.DATE_BASE],
    [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
  }),
  cdlEndorsements: Joi.string().max(100).allow(null, '').messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
  }),
  cprCertified: Joi.boolean().default(false).messages({}),
  emtCertified: Joi.boolean().default(false).messages({}),
  firstAidCertified: Joi.boolean().default(false).messages({}),
  defensiveDrivingCertified: Joi.boolean().default(false).messages({}),
  preferredVehicleTypes: Joi.array().items(Joi.number().integer()).default([]).messages({
    [VK.ARRAY_BASE]: M[VK.ARRAY_BASE],
    [VK.ITEMS_BASE]: M[VK.NUMBER_BASE],
    [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
  }),
  shiftPreference: Joi.string().max(50).allow(null, '').messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
  }),
  availability: Joi.string().max(50).allow(null, '').messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
  }),
  dlCopy: Joi.string().max(255).allow(null, '').messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
  }),
  status: Joi.string().valid('active', 'inactive').default('active').messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.ANY_ONLY]: M[VK.ANY_ONLY],
  }),
  hospitalId: Joi.number().integer().allow(null).messages({
    [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
    [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
  }),
  hospitalName: Joi.string().max(255).allow(null, '').messages({
    [VK.STRING_BASE]: M[VK.STRING_BASE],
    [VK.STRING_MAX]: M[VK.STRING_MAX],
  }),
};

// Create Driver Validator
export const createDriverValidation = celebrate(
  { [Segments.BODY]: Joi.object({ 
    ...commonFields,
    docIds: Joi.array().items(Joi.number().integer()).min(1).required().messages({
      [VK.ARRAY_BASE]: M[VK.ARRAY_BASE],
      [VK.ARRAY_MIN]: M[VK.ARRAY_MIN].replace('{#limit}', 'one'),
      [VK.ITEMS_BASE]: M[VK.NUMBER_BASE],
      [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
      [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
    })
  }).unknown(true) },
  { abortEarly: false }
);

// Update Driver Validator
export const updateDriverValidation = celebrate(
  {
    [Segments.PARAMS]: Joi.object({
      id: Joi.number().integer().required().messages({
        [VK.NUMBER_BASE]: M[VK.NUMBER_BASE],
        [VK.NUMBER_INTEGER]: M[VK.NUMBER_INTEGER],
        [VK.ANY_REQUIRED]: M[VK.ANY_REQUIRED],
      }),
    }),
    [Segments.BODY]: Joi.object(Object.fromEntries(Object.entries(commonFields).map(([key, val]) => [key, val.optional()]))).min(1).unknown(true),
  },
  { abortEarly: false }
);

// Get Driver by ID
export const getDriverByIdValidation = celebrate(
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

// Get All Drivers
export const getAllDriversValidation = celebrate(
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
      order: Joi.string()
        .valid('asc', 'desc')
        .default('asc')
        .messages({
          [VK.ANY_ONLY]: M[VK.ANY_ONLY],
        }),
      orderBy: Joi.string()
        .valid('firstName', 'lastName', 'dlNumber', 'status', 'createdAt')
        .default('createdAt')
        .messages({
          [VK.ANY_ONLY]: M[VK.ANY_ONLY],
        }),
    }),
  },
  { abortEarly: false }
);

// Delete Driver
export const deleteDriverValidation = celebrate(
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
