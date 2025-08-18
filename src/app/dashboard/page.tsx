
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { AppHeader } from '@/components/med-ai/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { DiagnosisResult } from '@/components/med-ai/diagnosis-result';

interface Assessment {
    id: string;
    formData: any;
    aiResult: any;
    createdAt: Timestamp;
}

function AssessmentHistory({ assessments }: { assessments: Assessment[] }) {
    if (assessments.length === 0) {
        return (
             <Card className="mt-8">
                <CardHeader>
                    <CardTitle>No History Found</CardTitle>
                    <CardDescription>
                        You have not completed any assessments yet.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Your past assessments will appear here once you complete them.</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle>Assessment History</CardTitle>
                <CardDescription>
                    Here are your previous assessments, with the most recent first.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {assessments.map(assessment => (
                        <AccordionItem value={assessment.id} key={assessment.id}>
                            <AccordionTrigger>
                                <div className="flex justify-between items-center w-full pr-4">
                                    <span className="font-semibold">{assessment.formData.mainConcern}</span>
                                    <Badge variant="outline">{new Date(assessment.createdAt.seconds * 1000).toLocaleDateString()}</Badge>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                               <DiagnosisResult data={assessment.aiResult} />
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        // Fetch assessments
        const q = query(
            collection(db, "assessments"), 
            where("userId", "==", user.uid),
            orderBy("createdAt", "desc")
        );
        const querySnapshot = await getDocs(q);
        const userAssessments = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Assessment));
        setAssessments(userAssessments);
      } else {
        router.push('/login');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            <AppHeader />
            <main className="flex-1 container mx-auto p-4 md:p-8">
                <div className="space-y-4">
                    <Skeleton className="h-8 w-1/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Card className="mt-8">
                        <CardHeader>
                            <Skeleton className="h-6 w-1/3" />
                            <Skeleton className="h-4 w-2/3" />
                        </CardHeader>
                        <CardContent className="space-y-4 pt-6">
                            <div className="flex justify-between items-center p-4 border rounded-md">
                                <Skeleton className="h-5 w-1/2" />
                                <Skeleton className="h-5 w-1/4" />
                            </div>
                             <div className="flex justify-between items-center p-4 border rounded-md">
                                <Skeleton className="h-5 w-1/2" />
                                <Skeleton className="h-5 w-1/4" />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
  }

  if (!user) {
    return null; 
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="space-y-4">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.email}!</p>
        </div>
        <AssessmentHistory assessments={assessments} />
      </main>
    </div>
  );
}
