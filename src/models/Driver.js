import { Model, DataTypes } from 'sequelize';
import { sequelize } from './index.js';

class Driver extends Model {}

Driver.init(
  {
    driver_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    first_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notEmpty: true }
    },
    last_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notEmpty: true }
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: true,
      validate: { isEmail: true }
    },
    phone: {
      type: DataTypes.STRING(15),
      allowNull: false,
      validate: { notEmpty: true }
    },
    date_of_birth: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    emergency_contact: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notEmpty: true }
    },
    dl_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: { notEmpty: true },
      unique: true
    },
    dl_class: {
      type: DataTypes.ENUM('Commercial', 'Heavy Vehicle', 'Light Vehicle', 'Motorcycle', 'Passenger', 'Hazmat'),
      allowNull: false,
    },
    dl_expiry_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: { notEmpty: true, isDate: true }
    },
    cdl_endorsements: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    cpr_certified: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    emt_certified: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    first_aid_certified: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    defensive_driving_certified: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    preferred_vehicle_types: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: '[]',
    },
    shift_preference: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    availability: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    dl_copy: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      allowNull: false,
      defaultValue: 'active',
    },
    doc_ids: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: '[]',
    },
    hospital_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    hospital_name: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'Driver',
    tableName: 't_ams_drivers',
    paranoid: true,
    timestamps: true,
    underscored: true,
    deletedAt: 'deleted_at',
  }
);

export default Driver;
