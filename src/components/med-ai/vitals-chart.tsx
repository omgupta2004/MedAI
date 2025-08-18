
"use client"

import type { z } from "zod";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, LabelList } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { formSchema } from "@/lib/schemas";


interface VitalsChartProps {
    vitals: z.infer<typeof formSchema>;
}

export function VitalsChart({ vitals }: VitalsChartProps) {
    const chartData = [
        { name: "Temp (°F)", value: Number(vitals.temperature) || 0, fill: "hsl(var(--chart-1))" },
        { name: "Heart Rate", value: Number(vitals.heartRate) || 0, fill: "hsl(var(--chart-2))" },
        { name: "Systolic BP", value: Number(vitals.bloodPressureSystolic) || 0, fill: "hsl(var(--chart-3))" },
        { name: "Diastolic BP", value: Number(vitals.bloodPressureDiastolic) || 0, fill: "hsl(var(--chart-4))" },
        { name: "O2 Sat (%)", value: Number(vitals.oxygenSaturation) || 0, fill: "hsl(var(--chart-5))" },
      ].filter(d => d.value > 0);

  return (
    <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
        <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={80} />
            <Tooltip
                cursor={{ fill: 'hsl(var(--accent))' }}
                contentStyle={{
                    background: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                }}
            />
            <Bar dataKey="value" name="Vital Value" barSize={40}>
                <LabelList dataKey="value" position="right" style={{ fill: "hsl(var(--foreground))" }} />
            </Bar>
        </BarChart>
        </ResponsiveContainer>
    </div>
  )
}
