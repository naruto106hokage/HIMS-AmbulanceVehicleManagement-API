import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index.js';

class VehicleType extends Model {
  static associate(models) {}
}

VehicleType.init(
  {
    vehicle_type_id: {
      type: DataTypes.INTEGER,
      field: 'vehicle_type_id',
      primaryKey: true,
      autoIncrement: true,
    },

    vehicle_type_code: {
      type: DataTypes.STRING(50),
      field: 'vehicle_type_code',
      allowNull: false,
      unique: true,
    },
    vehicle_type_name: {
      type: DataTypes.STRING(100),
      field: 'vehicle_type_name',
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: null,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      field: 'is_active',
      allowNull: false,
      defaultValue: true,
    },
    created_at: {
      type: DataTypes.DATE,
      field: 'created_at',
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'VehicleType',
    tableName: 't_ams_vehicle_types',
    timestamps: true,
    underscored: true,
    paranoid: true,
    createdAt: 'created_at',
  }
);

export default VehicleType;
