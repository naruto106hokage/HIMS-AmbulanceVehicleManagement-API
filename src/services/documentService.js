import documentQueries from '../queries/documentQueries.js';
import helper from '../utils/helper.js';
import logMessages from '../static/logMessages.js';
import consts from '../static/constants.js';
import { paginateSequelize } from '../utils/pagination.js';
import Document from '../models/Document.js';

export const createDocument = async (req) => {
  const snakeCaseData = helper.camelToSnake(req.body);
  const files = req.files;

  if (!files) {
    throw new Error(logMessages.DOCUMENT_NO_FILES);
  }

  const uploadResult = {
    successful: [],
    failed: [],
    errors: []
  };

  const documentTypes = {
    licenseCopy: 'licenseCopy',
    medicalCertificate: 'medicalCertificate',
    otherDocuments: 'otherDocuments'
  };

  // Process all files in a single loop
  const uploadPromises = Object.entries(documentTypes).flatMap(([fieldName, documentType]) => {
    if (!files[fieldName]) return [];
    
    return files[fieldName].map(async (file) => {
      try {
        const filePath = `/uploads/${file.filename}`;
        const document = await documentQueries.create({
          ...snakeCaseData,
          document_name: file.originalname,
          document_type: documentType,
          file_path: filePath,
          upload_date: new Date(),
          created_by: 1
        });
        return { success: true, data: helper.convertSnakeToCamelDeep(document.dataValues) };
      } catch (error) {
        return { 
          success: false, 
          error: {
            fileName: file.originalname,
            documentType: documentType,
            message: error.message
          }
        };
      }
    });
  });

  // Wait for all uploads to complete
  const uploadResults = await Promise.all(uploadPromises);

  // Process results
  uploadResults.forEach(result => {
    if (result.success) {
      uploadResult.successful.push(result.data);
    } else {
      uploadResult.failed.push(result.error);
      uploadResult.errors.push(`Failed to upload ${result.error.fileName}: ${result.error.message}`);
    }
  });

  if (uploadResult.successful.length === 0) {
    throw new Error(logMessages.DOCUMENT_NO_SUCCESSFUL_UPLOADS);
  }

  // If there were any failures, add a warning message
  if (uploadResult.failed.length > 0) {
    uploadResult.warning = logMessages.DOCUMENT_UPLOAD_WARNING
      .replace('{successCount}', uploadResult.successful.length)
      .replace('{failedCount}', uploadResult.failed.length);
  }

  return uploadResult;
};

export const deleteDocument = async (req) => {
  const { id } = req.params;
  const document = await documentQueries.getByPK(id);
  if (!document) return false;

  const where = {
    document_id: parseInt(id),
  };
  await documentQueries.delete(where);
  return true;
};

export const getAllDocuments = async (req) => {
  const result = await paginateSequelize(Document, {
    query: req.query,
    allowedFilters: Object.keys(consts.documentFilterKeyMap),
    keyMap: consts.documentFilterKeyMap
  });

  result.rows = helper.convertSnakeToCamelDeep(result.rows);
  return result;
};

export const getDocumentById = async (req) => {
  const { id } = req.params;
  const document = await documentQueries.getByPK(id);
  if (!document) return false;
  return helper.convertSnakeToCamelDeep(document);
};

export const updateDocument = async (req) => {
  const { id } = req.params;
  const snakeCaseData = helper.camelToSnake(req.body);

  // Fetch existing record
  const existing = await documentQueries.getByPK(id);
  if (!existing) {
    return false;
  }

  // Handle uploaded files
  const files = req.files;
  let filePath = existing.file_path;
  let documentType = existing.document_type;

  if (files) {
    // Check which type of document is being updated
    for (const [fieldName, docType] of Object.entries({
      licenseCopy: 'licenseCopy',
      medicalCertificate: 'medicalCertificate',
      otherDocuments: 'otherDocuments'
    })) {
      if (files[fieldName] && files[fieldName][0]) {
        filePath = `/uploads/${files[fieldName][0].filename}`;
        documentType = docType;
        // Set document_name from the documentType in the request body
        snakeCaseData.document_name = snakeCaseData.document_type;
        break;
      }
    }
  }

  await documentQueries.update(
    { document_id: id },
    {
      ...snakeCaseData,
      file_path: filePath,
      document_type: documentType
    }
  );

  const updatedDocument = await documentQueries.getByPK(id);
  return helper.convertSnakeToCamelDeep(updatedDocument);
}; 