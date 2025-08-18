
"use server";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { z } from "zod";

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const signinSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function signUp(
  values: z.infer<typeof signupSchema>
): Promise<{ success: boolean; error?: string }> {
  const parsed = signupSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Invalid input." };
  }

  try {
    await createUserWithEmailAndPassword(
      auth,
      parsed.data.email,
      parsed.data.password
    );
    return { success: true };
  } catch (error: any) {
    if (error.code === 'auth/operation-not-allowed') {
        return { success: false, error: "Sign-up is not enabled. Please enable Email/Password sign-in in the Firebase console." };
    }
    return { success: false, error: error.message };
  }
}

export async function signIn(
  values: z.infer<typeof signinSchema>
): Promise<{ success: boolean; error?: string }> {
  const parsed = signinSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Invalid input." };
  }

  try {
    await signInWithEmailAndPassword(
      auth,
      parsed.data.email,
      parsed.data.password
    );
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function signOut(): Promise<{ success: boolean; error?: string }> {
  try {
    await firebaseSignOut(auth);
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
