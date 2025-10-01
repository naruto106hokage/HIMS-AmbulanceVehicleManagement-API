import { celebrate, Segments } from 'celebrate';
import Joi from 'joi';
import consts, { VALIDATION_KEYS } from '../../static/constants.js';

const commonFields = {
  documentId: Joi.string()
    .allow(null, '')
    .messages({
      [VALIDATION_KEYS.STRING_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_BASE],
    })
    .label('Document ID'),

  hospitalId: Joi.number()
    .integer()
    .allow(null)
    .messages({
      [VALIDATION_KEYS.NUMBER_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_BASE],
      [VALIDATION_KEYS.NUMBER_INTEGER]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_INTEGER],
    })
    .label('Hospital ID'),

  hospitalName: Joi.string()
    .max(255)
    .allow(null, '')
    .messages({
      [VALIDATION_KEYS.STRING_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_BASE],
      [VALIDATION_KEYS.STRING_MAX]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_MAX],
    })
    .label('Hospital Name'),

  vehicleTypeId: Joi.number()
    .integer()
    .required()
    .messages({
      [VALIDATION_KEYS.NUMBER_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_BASE],
      [VALIDATION_KEYS.NUMBER_INTEGER]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_INTEGER],
      [VALIDATION_KEYS.ANY_REQUIRED]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.ANY_REQUIRED],
    })
    .label('Vehicle Type ID'),

  vehicleNumber: Joi.string()
    .max(50)
    .required()
    .messages({
      [VALIDATION_KEYS.STRING_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_BASE],
      [VALIDATION_KEYS.STRING_MAX]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_MAX],
      [VALIDATION_KEYS.ANY_REQUIRED]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.ANY_REQUIRED],
    })
    .label('Vehicle Number'),

  model: Joi.string()
    .max(50)
    .allow(null, '')
    .messages({
      [VALIDATION_KEYS.STRING_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_BASE],
      [VALIDATION_KEYS.STRING_MAX]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_MAX],
    })
    .label('Model'),

  vendor: Joi.string()
    .max(100)
    .allow(null, '')
    .messages({
      [VALIDATION_KEYS.STRING_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_BASE],
      [VALIDATION_KEYS.STRING_MAX]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_MAX],
    })
    .label('Vendor'),

  purchaseDate: Joi.date()
    .iso()
    .allow(null)
    .messages({
      [VALIDATION_KEYS.DATE_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.DATE_BASE],
    })
    .label('Purchase Date'),

  registrationDate: Joi.date()
    .iso()
    .allow(null)
    .messages({
      [VALIDATION_KEYS.DATE_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.DATE_BASE],
    })
    .label('Registration Date'),

  registrationNumber: Joi.string()
    .max(50)
    .allow(null, '')
    .messages({
      [VALIDATION_KEYS.STRING_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_BASE],
      [VALIDATION_KEYS.STRING_MAX]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.STRING_MAX],
    })
    .label('Registration Number'),

  status: Joi.string()
    .valid('available', 'on_trip', 'maintenance', 'idle', 'inactive')
    .messages({
      [VALIDATION_KEYS.ANY_ONLY]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.ANY_ONLY],
    })
    .label('Status'),

  fitnessValidity: Joi.date()
    .iso()
    .allow(null)
    .messages({
      [VALIDATION_KEYS.DATE_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.DATE_BASE],
    })
    .label('Fitness Validity'),

  insuranceDate: Joi.date()
    .iso()
    .allow(null)
    .messages({
      [VALIDATION_KEYS.DATE_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.DATE_BASE],
    })
    .label('Insurance Date'),

  insuranceValidity: Joi.date()
    .iso()
    .allow(null)
    .messages({
      [VALIDATION_KEYS.DATE_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.DATE_BASE],
    })
    .label('Insurance Validity'),

  lastServiceDate: Joi.date()
    .iso()
    .allow(null)
    .messages({
      [VALIDATION_KEYS.DATE_BASE]:
        consts.VALIDATION_MESSAGES[VALIDATION_KEYS.DATE_BASE],
    })
    .label('Last Service Date'),
};

const createVehicleSchema = {
  [Segments.BODY]: Joi.object({
    ...commonFields,
  }),
};

const updateVehicleSchema = {
  [Segments.BODY]: Joi.object(
    Object.fromEntries(
      Object.entries(commonFields).map(([key, value]) => [
        key,
        value.optional(),
      ])
    )
  ),
};

const getVehicleByIdSchema = {
  [Segments.PARAMS]: Joi.object({
    id: Joi.number()
      .integer()
      .min(1)
      .required()
      .messages({
        [VALIDATION_KEYS.NUMBER_BASE]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_BASE],
        [VALIDATION_KEYS.NUMBER_INTEGER]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_INTEGER],
        [VALIDATION_KEYS.ANY_REQUIRED]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.ANY_REQUIRED],
        [VALIDATION_KEYS.NUMBER_MIN]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_MIN],
      })
      .label('Vehicle ID'),
  }),
};

const getAllVehiclesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number()
      .integer()
      .min(1)
      .default(1)
      .messages({
        [VALIDATION_KEYS.NUMBER_BASE]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_BASE],
        [VALIDATION_KEYS.NUMBER_INTEGER]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_INTEGER],
        [VALIDATION_KEYS.NUMBER_MIN]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_MIN],
      })
      .label('Page'),

    limit: Joi.number()
      .integer()
      .min(1)
      .max(100)
      .default(10)
      .messages({
        [VALIDATION_KEYS.NUMBER_BASE]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_BASE],
        [VALIDATION_KEYS.NUMBER_INTEGER]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_INTEGER],
        [VALIDATION_KEYS.NUMBER_MIN]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_MIN],
        [VALIDATION_KEYS.NUMBER_MAX]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.NUMBER_MAX],
      })
      .label('Limit'),

    order: Joi.string()
      .valid('asc', 'desc')
      .default('asc')
      .messages({
        [VALIDATION_KEYS.ANY_ONLY]:
          consts.VALIDATION_MESSAGES[VALIDATION_KEYS.ANY_ONLY],
      })
      .label('Order'),
  }),
};

const vehicleValidator = {
  createVehicle: celebrate(createVehicleSchema, { abortEarly: false }),
  updateVehicle: celebrate(updateVehicleSchema, { abortEarly: false }),
  getVehicleById: celebrate(getVehicleByIdSchema, { abortEarly: false }),
  getAllVehicles: celebrate(getAllVehiclesSchema, { abortEarly: false }),
};

export default vehicleValidator;
