import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index.js';

class EquipmentMovementDetail extends Model {
  static associate(models) {
    // Associate with Booking
    this.belongsTo(models.Booking, {
      foreignKey: 'booking_id',
    });
  }
}

EquipmentMovementDetail.init(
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
    equipment_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    equipment_id: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    equipment_type: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    weight: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'in kg',
    },
    dimensions: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'e.g., "100x50x30 cm"',
    },
    fragile: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    temperature_controlled: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    temperature_range: {
      type: DataTypes.STRING(50),
      allowNull: true,
      comment: 'e.g., "2-8°C"',
    },
    special_handling_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    special_handling_instructions: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    insurance_required: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    insurance_value: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    responsible_person: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    responsible_phone: {
      type: DataTypes.STRING(15),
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
    modelName: 'EquipmentMovementDetail',
    tableName: 't_ams_equipment_movement_details',
    timestamps: true,
    underscored: true,
    paranoid: true,
    deletedAt: 'deleted_at',
  }
);

export default EquipmentMovementDetail; 