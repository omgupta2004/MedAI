
"use client";

import { Stethoscope, LogOut, LayoutDashboard, LogIn, UserPlus } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname, useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import React, { useEffect, useState } from 'react';
import { signOut } from '@/app/auth/actions';
import { useToast } from '@/hooks/use-toast';

function AuthButtons() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const { toast } = useToast();
    const pathname = usePathname();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const handleSignOut = async () => {
        const result = await signOut();
        if (result.success) {
            toast({ title: 'Success', description: 'Logged out successfully.' });
            router.push('/');
        } else {
            toast({ variant: 'destructive', title: 'Error', description: result.error });
        }
    };

    if (loading) {
        return <div className="flex gap-2"><Button variant="ghost" size="sm">...</Button></div>;
    }

    if (user) {
        return (
            <div className="flex items-center gap-2">
                {pathname !== '/dashboard' && (
                    <Link href="/dashboard">
                        <Button variant="ghost">
                            <LayoutDashboard className="mr-2" />
                            Dashboard
                        </Button>
                    </Link>
                )}
                <Button variant="outline" onClick={handleSignOut}>
                    <LogOut className="mr-2" />
                    Logout
                </Button>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-2">
            <Link href="/login">
                <Button variant="outline">
                    <LogIn className="mr-2" />
                    Login
                </Button>
            </Link>
            <Link href="/signup">
                <Button>
                    <UserPlus className="mr-2" />
                    Sign Up
                </Button>
            </Link>
        </div>
    );
}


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
            <AuthButtons />
        </div>
      </div>
    </header>
  );
}
