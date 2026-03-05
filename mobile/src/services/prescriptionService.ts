import { apiClient } from './apiClient';

export interface Medicine {
  name: string;
  dosage: string | null;
  duration: string | null;
}

export const prescriptionService = {
  async structureText(rawText: string) {
    const response = await apiClient.post('/prescriptions/structure', { raw_text: rawText });
    return response.data;
  },
  async savePrescription(payload: any) {
    const formData = new FormData();
    formData.append('doctor_name', payload.doctor_name || '');
    formData.append('visit_date', payload.visit_date || '');
    formData.append('diagnosis', payload.diagnosis || '');
    formData.append('raw_text', payload.raw_text);
    formData.append('medicines', JSON.stringify(payload.medicines));
    formData.append('image', { uri: payload.image_uri, type: 'image/jpeg', name: 'prescription.jpg' } as any);
    await apiClient.post('/prescriptions', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  async getPrescriptions() {
    const response = await apiClient.get('/prescriptions');
    return response.data;
  }
};
