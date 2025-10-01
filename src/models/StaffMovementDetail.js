import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index.js';

class StaffMovementDetail extends Model {
  static associate(models) {
    // Associate with Booking
    this.belongsTo(models.Booking, {
      foreignKey: 'booking_id',
    });
  }
}

StaffMovementDetail.init(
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
    staff_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    staff_id: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    staff_department: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    staff_designation: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    staff_phone: {
      type: DataTypes.STRING(15),
      allowNull: true,
    },
    staff_email: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    number_of_staff: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    purpose_of_travel: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    travel_type: {
      type: DataTypes.ENUM('official', 'training', 'conference', 'emergency', 'other'),
      allowNull: true,
    },
    return_trip_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    return_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    return_time: {
      type: DataTypes.TIME,
      allowNull: true,
    },
    accommodation_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    accommodation_details: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    meal_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    meal_preferences: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    special_requirements: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    authorized_by: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    authorization_date: {
      type: DataTypes.DATE,
      allowNull: true,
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
    modelName: 'StaffMovementDetail',
    tableName: 't_ams_staff_movement_details',
    timestamps: true,
    underscored: true,
    paranoid: true,
    deletedAt: 'deleted_at',
  }
);

export default StaffMovementDetail; 