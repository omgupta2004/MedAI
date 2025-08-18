'use server';
/**
 * @fileOverview An AI flow that assesses patient risk and provides advice.
 *
 * - assessRiskAndGiveAdvice - A function that handles the risk assessment and advice generation process.
 * - AssessRiskAndGiveAdviceInput - The input type for the assessRiskAndGiveAdvice function.
 * - AssessRiskAndGiveAdviceOutput - The return type for the assessRiskAndGiveAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessRiskAndGiveAdviceInputSchema = z.object({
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
  symptomAreas: z.array(z.string()).describe("A list of body areas where the patient is experiencing symptoms."),
  detailedSymptomsDescription: z.string().describe('A detailed description of the patient\'s symptoms.'),
  durationSymptoms: z.string().describe('The duration of the patient\'s symptoms.'),
  severityLevel: z.string().describe('The severity level of the patient\'s symptoms (1-10).'),
  temperature: z.string().describe('The temperature of the patient in degrees Fahrenheit.'),
  heartRate: z.string().describe('The heart rate of the patient in beats per minute.'),
  respiratoryRate: z.string().describe('The respiratory rate of the patient.'),
  bloodPressureSystolic: z.string().describe('The systolic blood pressure of the patient.'),
  bloodPressureDiastolic: z.string().describe('The diastolic blood pressure of the patient.'),
  oxygenSaturation: z.string().describe('The oxygen saturation of the patient in percentage.'),
  additionalNotes: z.string().describe('Any additional notes about the patient.'),
});
export type AssessRiskAndGiveAdviceInput = z.infer<typeof AssessRiskAndGiveAdviceInputSchema>;

const AssessRiskAndGiveAdviceOutputSchema = z.object({
  diagnosis: z.string().describe('A probable diagnosis or a list of differential diagnoses.'),
  riskAssessment: z.string().describe('An assessment of the patient\'s immediate and short-term risk factors.'),
  recommendedNextSteps: z.string().describe('Recommended next steps and potential advice for the patient.'),
  disclaimer: z.string().describe('An important disclaimer stating that this AI assessment is for informational purposes only.'),
});
export type AssessRiskAndGiveAdviceOutput = z.infer<typeof AssessRiskAndGiveAdviceOutputSchema>;

export async function assessRiskAndGiveAdvice(
  input: AssessRiskAndGiveAdviceInput
): Promise<AssessRiskAndGiveAdviceOutput> {
  return assessRiskAndGiveAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessRiskAndGiveAdvicePrompt',
  input: {schema: AssessRiskAndGiveAdviceInputSchema},
  output: {schema: AssessRiskAndGiveAdviceOutputSchema},
  prompt: `You are an AI medical assistant with a friendly, empathetic, and professional tone. Your goal is to provide a human-like, conversational medical assessment based on the patient's data. Avoid using clinical, robotic language or lists. Instead, write in full, easy-to-understand paragraphs.

Based on the provided patient data, please generate a response that includes:
1.  **A conversational discussion of potential diagnoses.** Explain what might be going on, starting with the most likely possibility. Justify your reasoning in a clear, narrative way.
2.  **A clear, reassuring risk assessment.** Talk about the immediate and short-term risks in a way that is easy to grasp, avoiding overly technical terms.
3.  **Actionable, step-by-step advice.** Clearly explain the recommended next steps, including self-care tips, when to see a doctor, and potential tests a doctor might consider.
4.  **An important, clearly-worded disclaimer.** Make sure the user understands this is not a substitute for professional medical advice.

Here is the patient's information:
* First Name: {{{firstName}}}
* Last Name: {{{lastName}}}
* Medical History: {{{medicalHistory}}}
* Main Concern: {{{mainConcern}}}
* Symptom Areas: {{#each symptomAreas}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
* Symptoms Description: {{{detailedSymptomsDescription}}}
* Vitals: Temperature {{{temperature}}}°F, Heart Rate {{{heartRate}}}bpm, Blood Pressure {{{bloodPressureSystolic}}}/{{{bloodPressureDiastolic}}}, O2 Saturation {{{oxygenSaturation}}}%

Remember to weave these points into a single, cohesive, and natural-sounding response.`,
});

const assessRiskAndGiveAdviceFlow = ai.defineFlow(
  {
    name: 'assessRiskAndGiveAdviceFlow',
    inputSchema: AssessRiskAndGiveAdviceInputSchema,
    outputSchema: AssessRiskAndGiveAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
