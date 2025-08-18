
"use client";

import { Stethoscope } from 'lucide-react';
import Link from 'next/link';

export function AppHeader() {
  return (
    <header className="bg-background text-primary-foreground shadow-md print-hidden">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-3">
          <Stethoscope className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-primary font-headline">
            MedAi Consult
          </h1>
        </Link>
        <div className='flex items-center gap-4'>
            <p className="hidden md:block text-sm text-primary">Your AI-Powered Health Companion</p>
        </div>
      </div>
    </header>
  );
}
