import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as prescriptionService from '../services/prescriptionService';
import { uploadToS3 } from '../services/s3Service';
import { structurePrescriptionText } from '../services/llmService';

export const structureText = async (req: AuthRequest, res: Response) => {
  try {
    const { raw_text } = req.body;

    if (!raw_text) {
      return res.status(400).json({ message: 'raw_text is required' });
    }

    const structured = await structurePrescriptionText(raw_text);
    res.json(structured);
  } catch (error: any) {
    console.error('Structure text error:', error);
    res.status(500).json({ message: 'Failed to structure text', error: error.message });
  }
};

export const createPrescription = async (req: AuthRequest, res: Response) => {
  try {
    const { doctor_name, visit_date, diagnosis, raw_text, medicines } = req.body;
    const file = req.file;

    if (!file || !raw_text) {
      return res.status(400).json({ message: 'Image and raw_text are required' });
    }

    const imageUrl = await uploadToS3(file);
    const parsedMedicines = JSON.parse(medicines || '[]');

    const prescriptionId = await prescriptionService.createPrescription(
      req.userId!,
      doctor_name,
      visit_date,
      diagnosis,
      raw_text,
      imageUrl
    );

    if (parsedMedicines.length > 0) {
      await prescriptionService.createMedicines(prescriptionId, parsedMedicines);
    }

    res.status(201).json({ message: 'Prescription created successfully', id: prescriptionId });
  } catch (error: any) {
    console.error('Create prescription error:', error);
    res.status(500).json({ message: 'Failed to create prescription', error: error.message });
  }
};

export const getPrescriptions = async (req: AuthRequest, res: Response) => {
  try {
    const prescriptions = await prescriptionService.getPrescriptionsByUserId(req.userId!);
    res.json(prescriptions);
  } catch (error: any) {
    console.error('Get prescriptions error:', error);
    res.status(500).json({ message: 'Failed to fetch prescriptions', error: error.message });
  }
};
