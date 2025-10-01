import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index.js';

class BookingType extends Model {
  static associate(models) {
    // Define associations here if needed
  }
}

BookingType.init(
  {
    type_id: {
      type: DataTypes.INTEGER,
      field: 'type_id',
      primaryKey: true,
      autoIncrement: true,
    },
    type_name: {
      type: DataTypes.STRING(50),
      field: 'type_name',
      allowNull: false,
    },
    type_code: {
      type: DataTypes.STRING(20),
      field: 'type_code',
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      field: 'is_active',
      defaultValue: true,
    },
    created_at: {
      type: DataTypes.DATE,
      field: 'created_at',
      defaultValue: DataTypes.NOW,
    },
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'BookingType',
    tableName: 't_ams_booking_types',
    timestamps: true,
    underscored: true,
    paranoid: true,
    deletedAt: 'deleted_at',
  }
);

export default BookingType;
