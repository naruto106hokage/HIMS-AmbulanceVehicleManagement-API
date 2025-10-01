import * as DocumentService from '../services/documentService.js';
import consts from '../static/constants.js';
import logMessages from '../static/logMessages.js';
import { response } from '../static/response.js';
import logger from '../utils/logger.js';

const createDocument = async (req, res) => {
  try {
    const results = await DocumentService.createDocument(req);
    return response.sendCreated(res, logMessages.DOCUMENT_CREATED, consts.RES_CODES.CRE, results);
  } catch (err) {
    logger.error(logMessages.DOCUMENT_CREATION_FAILED, err);
    return response.serverError(res, err.message, consts.RES_CODES.SERVER_ERROR);
  }
};

const deleteDocument = async (req, res) => {
  try {
    const deleted = await DocumentService.deleteDocument(req);
    if (!deleted) {
      return response.notFound(res, logMessages.DOCUMENT_NOT_FOUND);
    }
    return response.sendSuccess(res, logMessages.DOCUMENT_DELETED, consts.RES_CODES.OK);
  } catch (err) {
    logger.error(logMessages.DOCUMENT_DELETE_FAILED, err);
    return response.serverError(res, err.message, consts.RES_CODES.SERVER_ERROR);
  }
};

const getAllDocuments = async (req, res) => {
  try {
    const documents = await DocumentService.getAllDocuments(req);
    return response.sendSuccess(res, logMessages.DOCUMENTS_FETCHED_ALL, consts.RES_CODES.OK, documents);
  } catch (err) {
    logger.error(logMessages.DOCUMENT_FETCH_FAILED, err);
    return response.serverError(res, err.message, consts.RES_CODES.SERVER_ERROR);
  }
};

const getDocumentById = async (req, res) => {
  try {
    const document = await DocumentService.getDocumentById(req);
    
    if (!document) {
      return response.notFound(res, logMessages.DOCUMENT_NOT_FOUND);
    }

    return response.sendSuccess(res, logMessages.DOCUMENT_FETCHED, consts.RES_CODES.OK, document);
  } catch (err) {
    logger.error(logMessages.DOCUMENT_FETCH_FAILED, err);
    return response.serverError(res, err.message, consts.RES_CODES.SERVER_ERROR);
  }
};

const updateDocument = async (req, res) => {
  try {
    const updatedDocument = await DocumentService.updateDocument(req);
    if (!updatedDocument) {
      return response.notFound(res, logMessages.DOCUMENT_NOT_FOUND);
    }
    return response.sendSuccess(res, logMessages.DOCUMENT_UPDATED, consts.RES_CODES.OK, updatedDocument);
  } catch (err) {
    logger.error(logMessages.DOCUMENT_UPDATE_FAILED, err);
    return response.serverError(res, err.message, consts.RES_CODES.SERVER_ERROR);
  }
};

export default {
  createDocument,
  deleteDocument,
  getAllDocuments,
  getDocumentById,
  updateDocument,
}; 