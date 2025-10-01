import { DataTypes, Model } from 'sequelize';
import { sequelize } from './index.js';

class Document extends Model {
  static associate(models) {
    // Define associations here if needed
    Document.belongsTo(models.Driver, {
      foreignKey: 'driver_id'
    });
  }
}

Document.init(
  {
    document_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    document_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    document_type: {
      type: DataTypes.ENUM('licenseCopy', 'medicalCertificate'),
      allowNull: false,
    },
    file_path: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    upload_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    driver_id: {
      type: DataTypes.INTEGER,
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
    modelName: 'Document',
    tableName: 't_ams_documents',
    timestamps: true,
    underscored: true,
    paranoid: true,
    deletedAt: 'deleted_at',
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Document;
