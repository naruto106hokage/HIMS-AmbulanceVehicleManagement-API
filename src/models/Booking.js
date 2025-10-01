import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index.js';

class Booking extends Model {
  static associate(models) {
    // Associate with BookingType
    this.belongsTo(models.BookingType, {
      foreignKey: 'booking_type_id',
    });
    
    // Associate with Vehicle
    this.belongsTo(models.Vehicle, {
      foreignKey: 'vehicle_id',
    });
    
    // Associate with Driver
    this.belongsTo(models.Driver, {
      foreignKey: 'driver_id',
    });

    // Associate with detail models
    this.hasOne(models.PatientTransportDetail, {
      foreignKey: 'booking_id',
    });

    this.hasOne(models.EquipmentMovementDetail, {
      foreignKey: 'booking_id',
    });

    this.hasOne(models.StaffMovementDetail, {
      foreignKey: 'booking_id',
    });
  }
}

Booking.init(
  {
    booking_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    booking_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    booking_type_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    vehicle_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    driver_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    hospital_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    hospital_name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    requester_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    requester_phone: {
      type: DataTypes.STRING(15),
      allowNull: false,
    },
    requester_email: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    pickup_location: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    drop_location: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    pickup_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    pickup_time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    estimated_duration: {
      type: DataTypes.INTEGER, // in minutes
      allowNull: true,
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'emergency'),
      defaultValue: 'medium',
    },
    status: {
      type: DataTypes.ENUM(
        'pending',
        'confirmed',
        'assigned',
        'in_progress',
        'completed',
        'cancelled',
        'no_show'
      ),
      defaultValue: 'pending',
    },
    special_requirements: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    estimated_cost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    actual_cost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    payment_status: {
      type: DataTypes.ENUM('pending', 'paid', 'partial', 'waived'),
      defaultValue: 'pending',
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    assigned_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    assigned_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    started_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    completed_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    cancelled_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    cancelled_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    cancellation_reason: {
      type: DataTypes.TEXT,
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
    allocation_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Booking',
    tableName: 't_ams_bookings',
    timestamps: true,
    underscored: true,
    paranoid: true,
    deletedAt: 'deleted_at',
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Booking; 