import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index.js';

class DriverAllocation extends Model {
  static associate(models) {
    // Associations if needed
    // this.belongsTo(models.Booking, { foreignKey: 'booking_id' });
    // this.belongsTo(models.Driver, { foreignKey: 'driver_id' });
    // this.belongsTo(models.Vehicle, { foreignKey: 'vehicle_id' });
  }
}

DriverAllocation.init(
  {
    allocation_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    booking_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    driver_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    vehicle_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    allocated_by: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    allocated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    notes: {
      type: DataTypes.TEXT,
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
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'DriverAllocation',
    tableName: 't_ams_driver_allocation',
    timestamps: true,
    underscored: true,
    paranoid: true,
    deletedAt: 'deleted_at',
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default DriverAllocation; 