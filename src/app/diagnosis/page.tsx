
"use client";

import React, { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import type { AssessRiskAndGiveAdviceOutput } from "@/ai/flows/assess-risk-and-give-advice";
import { getAIDiagnosis } from "./actions";
import { AppHeader } from "@/components/med-ai/header";
import { PatientForm } from "@/components/med-ai/patient-form";
import { DiagnosisResult } from "@/components/med-ai/diagnosis-result";
import type { z } from "zod";
import type { formSchema } from "@/lib/schemas";

export default function DiagnosisPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AssessRiskAndGiveAdviceOutput | null>(null);
  const [formData, setFormData] = useState<z.infer<typeof formSchema> | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleFormSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setResult(null);
    setFormData(null);

    const response = await getAIDiagnosis(values);

    if (response.success && response.data) {
      setResult(response.data);
      setFormData(values);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: response.error || "An unexpected error occurred.",
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-1 container mx-auto p-4 md:p-8 space-y-8">
        <PatientForm onSubmit={handleFormSubmit} isLoading={isLoading} />
        <div ref={resultsRef}>
          {result && formData && <DiagnosisResult data={result} vitals={formData} />}
        </div>
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground print-hidden">
        © {new Date().getFullYear()} MedAi Consult. All rights reserved.
      </footer>
    </div>
  );
}
