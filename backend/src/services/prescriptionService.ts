import { query } from '../config/database';
import { v4 as uuidv4 } from 'uuid';

interface Medicine {
  name: string;
  dosage: string | null;
  duration: string | null;
}

export const createPrescription = async (
  userId: string,
  doctorName: string | null,
  visitDate: string | null,
  diagnosis: string | null,
  rawText: string,
  imageUrl: string
): Promise<string> => {
  const prescriptionId = uuidv4();

  const sql = `
    INSERT INTO prescriptions (id, user_id, doctor_name, visit_date, diagnosis, raw_text, image_url, created_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
    RETURNING id
  `;

  await query(sql, [prescriptionId, userId, doctorName, visitDate, diagnosis, rawText, imageUrl]);
  return prescriptionId;
};

export const createMedicines = async (prescriptionId: string, medicines: Medicine[]): Promise<void> => {
  for (const medicine of medicines) {
    const medicineId = uuidv4();
    const sql = `
      INSERT INTO medicines (id, prescription_id, medicine_name, dosage, duration)
      VALUES ($1, $2, $3, $4, $5)
    `;
    await query(sql, [medicineId, prescriptionId, medicine.name, medicine.dosage, medicine.duration]);
  }
};

export const getPrescriptionsByUserId = async (userId: string): Promise<any[]> => {
  const sql = `
    SELECT 
      p.id, p.doctor_name, p.visit_date, p.diagnosis, p.image_url, p.created_at,
      json_agg(json_build_object('name', m.medicine_name, 'dosage', m.dosage, 'duration', m.duration)) as medicines
    FROM prescriptions p
    LEFT JOIN medicines m ON p.id = m.prescription_id
    WHERE p.user_id = $1
    GROUP BY p.id
    ORDER BY p.visit_date DESC NULLS LAST, p.created_at DESC
  `;

  const result = await query(sql, [userId]);
  return result.rows;
};
