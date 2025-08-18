
import type { AssessRiskAndGiveAdviceOutput } from "@/ai/flows/assess-risk-and-give-advice";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, BookMarked, HeartPulse, Printer, ShieldCheck, Stethoscope } from "lucide-react";
import { ResultSection } from "./result-section";
import type { z } from "zod";
import type { formSchema } from "@/lib/schemas";
import { VitalsChart } from "./vitals-chart";

interface DiagnosisResultProps {
  data: AssessRiskAndGiveAdviceOutput;
  vitals: z.infer<typeof formSchema>;
}

export function DiagnosisResult({ data, vitals }: DiagnosisResultProps) {
  const handlePrint = () => {
    window.print();
  };

  const hasVitals = vitals.temperature || vitals.heartRate || vitals.bloodPressureSystolic || vitals.oxygenSaturation;

  return (
    <Card className="w-full animate-in fade-in duration-500 printable-area">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline text-2xl">Your MedAi Consult Results</CardTitle>
        <Button variant="outline" size="icon" onClick={handlePrint} className="print-hidden">
          <Printer className="h-4 w-4" />
          <span className="sr-only">Print Results</span>
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <Alert variant="destructive" className="bg-destructive/10 border-destructive/50 text-destructive">
          <AlertTriangle className="h-4 w-4 !text-destructive" />
          <AlertTitle className="font-bold">Important Disclaimer</AlertTitle>
          <AlertDescription>
            {data.disclaimer}
          </AlertDescription>
        </Alert>

        <ResultSection
          icon={<Stethoscope className="text-primary" />}
          title="Probable Diagnosis / Differential Diagnoses"
          content={data.diagnosis}
        />

        <ResultSection
          icon={<ShieldCheck className="text-primary" />}
          title="Risk Assessment"
          content={data.riskAssessment}
        />
        
        {hasVitals && (
            <ResultSection
            icon={<HeartPulse className="text-primary" />}
            title="Vital Signs Overview"
            content=""
            >
                <div className="pl-11 pt-4">
                    <VitalsChart vitals={vitals} />
                </div>
            </ResultSection>
        )}

        <ResultSection
          icon={<BookMarked className="text-primary" />}
          title="Recommended Next Steps & Advice"
          content={data.recommendedNextSteps}
        />
      </CardContent>
    </Card>
  );
}
