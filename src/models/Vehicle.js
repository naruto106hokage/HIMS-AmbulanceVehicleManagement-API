import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index.js';

class Vehicle extends Model {
  static associate(models) {
    // Associate with VehicleType
    this.belongsTo(models.VehicleType, {
      foreignKey: 'vehicle_type_id',
    });
  }
}

Vehicle.init(
  {
    vehicle_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    document_id: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    hospital_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    hospital_name: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    vehicle_type_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    vehicle_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    model: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    vendor: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    purchase_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    registration_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    registration_number: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(
        'available',
        'on_trip',
        'maintenance',
        'idle',
        'inactive'
      ),
      defaultValue: 'available',
    },
    fitness_validity: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    insurance_validity: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    insurance_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    last_service_date: {
      type: DataTypes.DATEONLY,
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
    modelName: 'Vehicle',
    tableName: 't_ams_vehicles',
    timestamps: true,
    underscored: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
  }
);

export default Vehicle;
