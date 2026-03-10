/**
 * App: Landing Page
 * Package: landing-page
 * File: actions.ts
 * Version: 0.1.0
 * Turns: 14
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T16:20:43Z
 * Exports: type LoginActionState, loginAction, logoutAction
 * Description: Defines the server actions that manage login validation and session lifecycle.
 */

"use server";

import { redirect } from "next/navigation";
import { buildSession, clearSession, loginSchema, setSession } from "@/lib/auth";

export type LoginActionState = {
  message: string | null;
  fieldErrors: {
    email?: string[];
    password?: string[];
  };
};

/** Validates login input, creates a lightweight session, and redirects home on success. */
export async function loginAction(
  _previousState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  const parsedCredentials = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password")
  });

  if (!parsedCredentials.success) {
    return {
      message: "Fix the highlighted fields to open the authenticated workspace.",
      fieldErrors: parsedCredentials.error.flatten().fieldErrors
    };
  }

  await setSession(buildSession(parsedCredentials.data));
  redirect("/");
}

/** Clears the active session and returns the visitor to the public landing page. */
export async function logoutAction(): Promise<never> {
  await clearSession();
  redirect("/");
}
