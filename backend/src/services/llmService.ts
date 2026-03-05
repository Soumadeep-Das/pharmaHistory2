import axios from 'axios';

interface StructuredPrescription {
  doctor_name: string | null;
  visit_date: string | null;
  diagnosis: string | null;
  medicines: Array<{
    name: string;
    dosage: string | null;
    duration: string | null;
  }>;
}

export const structurePrescriptionText = async (rawText: string): Promise<StructuredPrescription> => {
  const prompt = `Extract prescription information from the following text and return ONLY valid JSON with this exact structure:
{
  "doctor_name": "string or null",
  "visit_date": "YYYY-MM-DD or null",
  "diagnosis": "string or null",
  "medicines": [
    {
      "name": "string",
      "dosage": "string or null",
      "duration": "string or null"
    }
  ]
}

Text: ${rawText}

Return only the JSON object, no additional text.`;

  const response = await axios.post(
    process.env.LLM_API_URL!,
    {
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.1,
    },
    {
      headers: {
        'Authorization': `Bearer ${process.env.LLM_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  );

  const content = response.data.choices[0].message.content;
  return JSON.parse(content);
};
