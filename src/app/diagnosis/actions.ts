
"use server";

import { assessRiskAndGiveAdvice, type AssessRiskAndGiveAdviceOutput } from '@/ai/flows/assess-risk-and-give-advice';
import { formSchema } from '@/lib/schemas';
import type { z } from 'zod';
import { auth, db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function getAIDiagnosis(
  values: z.infer<typeof formSchema>
): Promise<{ success: boolean; data?: AssessRiskAndGiveAdviceOutput; error?: string }> {
  const parsed = formSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: 'Invalid input.' };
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
  };

  try {
    const result = await assessRiskAndGiveAdvice(inputForAI);

    const currentUser = auth.currentUser;
    if (currentUser) {
        try {
            await addDoc(collection(db, "assessments"), {
                userId: currentUser.uid,
                formData: parsed.data,
                aiResult: result,
                createdAt: serverTimestamp()
            });
        } catch (dbError) {
            console.error("Error saving assessment to Firestore:", dbError);
            // We can decide if this should be a critical error. For now, we'll just log it.
        }
    }

    return { success: true, data: result };
  } catch (error) {
    console.error('Error getting AI diagnosis:', error);
    return { success: false, error: 'An error occurred while communicating with the AI. Please try again.' };
  }
}
