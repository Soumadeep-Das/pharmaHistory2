import { Router } from 'express';
import multer from 'multer';
import { authMiddleware } from '../middleware/auth';
import * as prescriptionController from '../controllers/prescriptionController';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/structure', authMiddleware, prescriptionController.structureText);
router.post('/', authMiddleware, upload.single('image'), prescriptionController.createPrescription);
router.get('/', authMiddleware, prescriptionController.getPrescriptions);

export default router;
