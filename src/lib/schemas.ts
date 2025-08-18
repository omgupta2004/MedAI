import { z } from "zod";

export const formSchema = z.object({
  firstName: z.string().min(1, { message: "First name is required." }),
  lastName: z.string().min(1, { message: "Last name is required." }),
  dateOfBirth: z.string().min(1, { message: "Date of Birth is required." }),
  gender: z.string().min(1, { message: "Gender is required." }),
  phoneNumber: z.string().min(10, { message: "Please enter a valid phone number." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  medicalHistory: z.string().optional(),
  currentMedications: z.string().optional(),
  knownAllergies: z.string().optional(),
  mainConcern: z.string().min(1, { message: "This field is required." }),
  detailedSymptomsDescription: z.string().min(1, { message: "This field is required." }),
  durationSymptoms: z.string().min(1, { message: "This field is required." }),
  severityLevel: z.string().min(1, { message: "Severity level (1-10) is required." }),
  temperature: z.string().optional(),
  heartRate: z.string().optional(),
  respiratoryRate: z.string().optional(),
  bloodPressureSystolic: z.string().optional(),
  bloodPressureDiastolic: z.string().optional(),
  oxygenSaturation: z.string().optional(),
  additionalNotes: z.string().optional(),
});
