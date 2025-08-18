
"use server";

import { assessRiskAndGiveAdvice, type AssessRiskAndGiveAdviceOutput } from '@/ai/flows/assess-risk-and-give-advice';
import { formSchema } from '@/lib/schemas';
import type { z } from 'zod';

export async function getAIDiagnosis(
  values: z.infer<typeof formSchema>
): Promise<{ success: boolean; data?: AssessRiskAndGiveAdviceOutput; error?: string }> {
  const parsed = formSchema.safeParse(values);
  if (!parsed.success) {
    // Manually construct an error message if parsing fails
    const errorMessage = parsed.error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ');
    return { success: false, error: `Invalid input: ${errorMessage}` };
  }

  const inputForAI = {
    ...parsed.data,
    medicalHistory: parsed.data.medicalHistory || 'Not provided',
    currentMedications: parsed.data.currentMedications || 'Not provided',
    knownAllergies: parsed.data.knownAllergies || 'Not provided',
    temperature: parsed.data.temperature || 'Not provided',
    heartRate: parsed.data.heartRate || 'Not provided',
    respiratoryRate: parsed.data.respiratoryRate || 'Not provided',
    bloodPressureSystolic: parsed.data.bloodPressureSystolic || 'Not provided',
    bloodPressureDiastolic: parsed.data.bloodPressureDiastolic || 'Not provided',
    oxygenSaturation: parsed.data.oxygenSaturation || 'Not provided',
    additionalNotes: parsed.data.additionalNotes || 'Not provided',
    detailedSymptomsDescription: (parsed.data.detailedSymptomsDescription && parsed.data.detailedSymptomsDescription.length > 0) 
      ? parsed.data.detailedSymptomsDescription.join(', ') 
      : 'Not provided',
  };

  try {
    const result = await assessRiskAndGiveAdvice(inputForAI);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error getting AI diagnosis:', error);
    return { success: false, error: 'An error occurred while communicating with the AI. Please try again.' };
  }
}
