// This file is machine-generated - edit with caution!
'use server';
/**
 * @fileOverview A medical diagnosis AI agent.
 *
 * - generateDiagnosis - A function that handles the diagnosis process.
 * - GenerateDiagnosisInput - The input type for the generateDiagnosis function.
 * - GenerateDiagnosisOutput - The return type for the generateDiagnosis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDiagnosisInputSchema = z.object({
  firstName: z.string().describe('The first name of the patient.'),
  lastName: z.string().describe('The last name of the patient.'),
  dateOfBirth: z.string().describe('The date of birth of the patient.'),
  gender: z.string().describe('The gender of the patient.'),
  phoneNumber: z.string().describe('The phone number of the patient.'),
  email: z.string().describe('The email of the patient.'),
  medicalHistory: z.string().describe('The medical history of the patient.'),
  currentMedications: z.string().describe('The current medications of the patient.'),
  knownAllergies: z.string().describe('The known allergies of the patient.'),
  mainConcern: z.string().describe('The main concern/primary symptom of the patient.'),
  detailedSymptomsDescription: z.string().describe('A detailed description of the patient\'s symptoms.'),
  durationSymptoms: z.string().describe('The duration of the patient\'s symptoms.'),
  severityLevel: z.number().describe('The severity level of the patient\'s symptoms on a scale of 1-10.'),
  temperature: z.number().describe('The temperature of the patient in degrees Fahrenheit.'),
  heartRate: z.number().describe('The heart rate of the patient in beats per minute.'),
  respiratoryRate: z.string().describe('The respiratory rate of the patient.'),
  bloodPressureSystolic: z.number().describe('The systolic blood pressure of the patient.'),
  bloodPressureDiastolic: z.number().describe('The diastolic blood pressure of the patient.'),
  oxygenSaturation: z.number().describe('The oxygen saturation of the patient as a percentage.'),
  additionalNotes: z.string().describe('Any additional notes about the patient.'),
});
export type GenerateDiagnosisInput = z.infer<typeof GenerateDiagnosisInputSchema>;

const GenerateDiagnosisOutputSchema = z.object({
  diagnosis: z.string().describe('A list of potential diagnoses with brief justifications.'),
  riskAssessment: z.string().describe('An assessment of the patient\'s immediate and short-term risk factors.'),
  recommendations: z.string().describe('Recommended next steps and potential advice for the patient.'),
  disclaimer: z.string().describe('A disclaimer stating that this AI assessment is for informational purposes only.'),
});
export type GenerateDiagnosisOutput = z.infer<typeof GenerateDiagnosisOutputSchema>;

export async function generateDiagnosis(input: GenerateDiagnosisInput): Promise<GenerateDiagnosisOutput> {
  return generateDiagnosisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDiagnosisPrompt',
  input: {schema: GenerateDiagnosisInputSchema},
  output: {schema: GenerateDiagnosisOutputSchema},
  prompt: `You are an AI medical assistant named MedAi Consult. Your task is to analyze patient data and generate a list of potential diagnoses, risk assessments, and recommendations.

Follow these guidelines:

1.  **A probable diagnosis or a list of differential diagnoses** (most likely first, with brief justifications).
2.  **An assessment of the patient's immediate and short-term risk factors** (e.g., severity of condition, potential complications, need for urgent care).
3.  **Recommended next steps and potential advice**, including:
    *   Whether professional medical attention is advised (and how urgently).
    *   Suggestions for immediate self-care (if applicable and safe).
    *   Any specific tests or investigations that might be relevant.
    *   General advice on managing the symptoms.
4.  **Important Disclaimer**: Clearly state that this AI assessment is for informational purposes only and does not substitute professional medical advice, diagnosis, or treatment. Patients should always consult with a qualified healthcare provider for any health concerns.

Here is the patient information:

Patient Information:
*   **First Name:** {{{firstName}}}
*   **Last Name:** {{{lastName}}}
*   **Date of Birth:** {{{dateOfBirth}}}
*   **Gender:** {{{gender}}}
*   **Phone Number:** {{{phoneNumber}}}
*   **Email:** {{{email}}}
*   **Medical History:** {{{medicalHistory}}}
*   **Current Medications:** {{{currentMedications}}}
*   **Known Allergies:** {{{knownAllergies}}}

Symptoms & Vital Signs:
*   **Main Concern/Primary Symptom:** {{{mainConcern}}}
*   **Detailed Symptoms Description:** {{{detailedSymptomsDescription}}}
*   **Duration of Symptoms:** {{{durationSymptoms}}}
*   **Severity Level (1-10):** {{{severityLevel}}}
*   **Temperature (°F):** {{{temperature}}}
*   **Heart Rate (bpm):** {{{heartRate}}}
*   **Respiratory Rate:** {{{respiratoryRate}}}
*   **Blood Pressure (Systolic/Diastolic):** {{{bloodPressureSystolic}}}/{{{bloodPressureDiastolic}}}
*   **Oxygen Saturation (%):** {{{oxygenSaturation}}}
*   **Additional Notes:** {{{additionalNotes}}}

Output Format:

## Patient Medical Assessment

### 1. Probable Diagnosis / Differential Diagnoses
*   **[Diagnosis 1]:** [Brief justification based on symptoms and vital signs.]
*   **[Diagnosis 2 (if applicable)]:** [Brief justification.]
*   *(Continue as needed)*

---

### 2. Risk Assessment
*   **Immediate Risk:** [Assess immediate severity, e.g., \"Low,\" \"Moderate,\" \"High,\" with reasons.]
*   **Short-Term Risk:** [Potential complications, progression, or need for follow-up.]

---

### 3. Recommended Next Steps & Advice
*   **Professional Medical Attention:** [e.g., \"Consult a doctor within 24 hours,\" \"Seek emergency medical care immediately,\" \"Schedule an appointment at your convenience.\"]
*   **Immediate Self-Care (if applicable):** [e.g., \"Rest, stay hydrated,\" \"Monitor temperature.\"]
*   **Relevant Tests/Investigations:** [e.g., \"Blood tests (CBC, CRP),\" \"Urinalysis,\" \"Imaging (X-ray, Ultrasound).\"]
*   **General Symptom Management:** [e.g., \"Over-the-counter pain relievers,\" \"Warm compresses.\"]

---

### 4. Important Disclaimer
**This AI assessment is for informational purposes only and does not substitute professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider for any health concerns or before making any decisions related to your health.**`,
});

const generateDiagnosisFlow = ai.defineFlow(
  {
    name: 'generateDiagnosisFlow',
    inputSchema: GenerateDiagnosisInputSchema,
    outputSchema: GenerateDiagnosisOutputSchema,
  },
  async input => {
    const {
      firstName,
      lastName,
      dateOfBirth,
      gender,
      phoneNumber,
      email,
      medicalHistory,
      currentMedications,
      knownAllergies,
      mainConcern,
      detailedSymptomsDescription,
      durationSymptoms,
      severityLevel,
      temperature,
      heartRate,
      respiratoryRate,
      bloodPressureSystolic,
      bloodPressureDiastolic,
      oxygenSaturation,
      additionalNotes,
    } = input;

    const {output} = await prompt({
      firstName,
      lastName,
      dateOfBirth,
      gender,
      phoneNumber,
      email,
      medicalHistory,
      currentMedications,
      knownAllergies,
      mainConcern,
      detailedSymptomsDescription,
      durationSymptoms,
      severityLevel,
      temperature,
      heartRate,
      respiratoryRate,
      bloodPressureSystolic,
      bloodPressureDiastolic,
      oxygenSaturation,
      additionalNotes,
    });
    return output!;
  }
);
