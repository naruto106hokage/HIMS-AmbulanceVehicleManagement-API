import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index.js';

class PatientTransportDetail extends Model {
  static associate(models) {
    // Associate with Booking
    this.belongsTo(models.Booking, {
      foreignKey: 'booking_id',
    });
  }
}

PatientTransportDetail.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    booking_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    patient_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    patient_id: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    patient_age: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    patient_gender: {
      type: DataTypes.ENUM('male', 'female', 'other'),
      allowNull: true,
    },
    patient_condition: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    medical_requirements: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    escort_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    escort_name: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    escort_phone: {
      type: DataTypes.STRING(15),
      allowNull: true,
    },
    escort_relationship: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    wheelchair_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    stretcher_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    oxygen_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    ventilator_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'PatientTransportDetail',
    tableName: 't_ams_internal_patient_transport_details',
    timestamps: true,
    underscored: true,
    paranoid: true,
    deletedAt: 'deleted_at',
  }
);

export default PatientTransportDetail; 