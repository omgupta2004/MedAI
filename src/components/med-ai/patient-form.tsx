"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, ClipboardPen, HeartPulse, Loader2, Microscope, Stethoscope, StickyNote } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formSchema } from "@/lib/schemas";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";


interface PatientFormProps {
  onSubmit: (values: z.infer<typeof formSchema>) => void;
  isLoading: boolean;
}

export function PatientForm({ onSubmit, isLoading }: PatientFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: "",
      phoneNumber: "",
      email: "",
      medicalHistory: "",
      currentMedications: "",
      knownAllergies: "",
      mainConcern: "",
      detailedSymptomsDescription: "",
      durationSymptoms: "",
      severityLevel: "5",
      temperature: "",
      heartRate: "",
      respiratoryRate: "",
      bloodPressureSystolic: "",
      bloodPressureDiastolic: "",
      oxygenSaturation: "",
      additionalNotes: "",
    },
  });

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Patient Assessment Form</CardTitle>
        <CardDescription>
          Please fill out the form with as much detail as possible for the most accurate AI assessment.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-lg font-semibold font-headline"><ClipboardPen className="w-5 h-5" />Patient Information</h3>
              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="firstName" render={({ field }) => (
                  <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="lastName" render={({ field }) => (
                  <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="dateOfBirth" render={({ field }) => (
                  <FormItem className="flex flex-col"><FormLabel>Date of Birth</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                            {field.value ? (format(new Date(field.value), "PPP")) : (<span>Pick a date</span>)}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar captionLayout="dropdown-buttons" fromYear={1900} toYear={new Date().getFullYear()} mode="single" selected={field.value ? new Date(field.value) : undefined} onSelect={(date) => field.onChange(date?.toISOString().split('T')[0])} disabled={(date) => date > new Date() || date < new Date("1900-01-01")} initialFocus />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="gender" render={({ field }) => (
                  <FormItem><FormLabel>Gender</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl>
                      <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                  <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="e.g., 555-123-4567" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input placeholder="john.doe@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-lg font-semibold font-headline"><Microscope className="w-5 h-5" />Medical Background</h3>
              <Separator />
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="medicalHistory" render={({ field }) => (
                    <FormItem><FormLabel>Medical History</FormLabel><FormControl><Textarea placeholder="e.g., Hypertension, Diabetes" {...field} /></FormControl><FormDescription>List any pre-existing conditions.</FormDescription><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="currentMedications" render={({ field }) => (
                    <FormItem><FormLabel>Current Medications</FormLabel><FormControl><Textarea placeholder="e.g., Lisinopril 10mg" {...field} /></FormControl><FormDescription>Include dosage and frequency.</FormDescription><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="knownAllergies" render={({ field }) => (
                    <FormItem><FormLabel>Known Allergies</FormLabel><FormControl><Textarea placeholder="e.g., Penicillin, Peanuts" {...field} /></FormControl><FormDescription>Include medication and food allergies.</FormDescription><FormMessage /></FormItem>
                  )} />
               </div>
            </div>

            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-lg font-semibold font-headline"><Stethoscope className="w-5 h-5" />Symptoms</h3>
              <Separator />
              <FormField control={form.control} name="mainConcern" render={({ field }) => (
                <FormItem><FormLabel>Main Concern / Primary Symptom</FormLabel><FormControl><Input placeholder="e.g., Severe headache" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="detailedSymptomsDescription" render={({ field }) => (
                <FormItem><FormLabel>Detailed Symptoms Description</FormLabel><FormControl><Textarea placeholder="Describe your symptoms in detail..." {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="durationSymptoms" render={({ field }) => (
                  <FormItem><FormLabel>Duration of Symptoms</FormLabel><FormControl><Input placeholder="e.g., 3 days" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="severityLevel" render={({ field }) => (
                  <FormItem><FormLabel>Severity Level (1-10)</FormLabel>
                    <FormControl>
                      <div className="flex items-center gap-4">
                        <Slider defaultValue={[5]} min={1} max={10} step={1} onValueChange={(value) => field.onChange(String(value[0]))} />
                        <span className="font-bold text-lg text-primary w-8 text-center">{field.value}</span>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
            </div>

            <div className="space-y-4">
               <h3 className="flex items-center gap-2 text-lg font-semibold font-headline"><HeartPulse className="w-5 h-5" />Vital Signs (Optional)</h3>
              <Separator />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <FormField control={form.control} name="temperature" render={({ field }) => (
                  <FormItem><FormLabel>Temperature (°F)</FormLabel><FormControl><Input placeholder="98.6" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="heartRate" render={({ field }) => (
                  <FormItem><FormLabel>Heart Rate (bpm)</FormLabel><FormControl><Input placeholder="70" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="respiratoryRate" render={({ field }) => (
                  <FormItem><FormLabel>Resp. Rate</FormLabel><FormControl><Input placeholder="16" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="bloodPressureSystolic" render={({ field }) => (
                  <FormItem><FormLabel>BP Systolic</FormLabel><FormControl><Input placeholder="120" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                 <FormField control={form.control} name="bloodPressureDiastolic" render={({ field }) => (
                  <FormItem><FormLabel>BP Diastolic</FormLabel><FormControl><Input placeholder="80" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="oxygenSaturation" render={({ field }) => (
                  <FormItem><FormLabel>O2 Sat. (%)</FormLabel><FormControl><Input placeholder="98" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-lg font-semibold font-headline"><StickyNote className="w-5 h-5" />Additional Notes</h3>
              <Separator />
               <FormField control={form.control} name="additionalNotes" render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea placeholder="Anything else you'd like to add?" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
            </div>

            <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
              {isLoading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>) : "Get AI Diagnosis"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
