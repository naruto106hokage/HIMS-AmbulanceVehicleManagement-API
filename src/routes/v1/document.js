import express from 'express';
import DocumentController from '../../controllers/documentController.js';
import upload from '../../utils/multer.js';

const router = express.Router();

// path - /v1/document
router.post(
  '/',
  upload.fields([
    { name: 'licenseCopy', maxCount: 1 },
    { name: 'medicalCertificate', maxCount: 1 },
  ]),
  DocumentController.createDocument
);

router.get(
  '/',
  DocumentController.getAllDocuments
);

router.get(
  '/:id',
  DocumentController.getDocumentById
);

router.put(
  '/:id',
  upload.fields([
    { name: 'licenseCopy', maxCount: 1 },
    { name: 'medicalCertificate', maxCount: 1 },
  ]),
  DocumentController.updateDocument
);

router.delete(
  '/:id',
  DocumentController.deleteDocument
);

export default router; 