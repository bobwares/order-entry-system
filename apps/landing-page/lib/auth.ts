/**
 * App: Landing Page
 * Package: landing-page
 * File: auth.ts
 * Version: 0.1.0
 * Turns: 14
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T16:20:43Z
 * Exports: authCookieName, loginSchema, type LoginInput, type AuthSession, buildSession, readSession, setSession, clearSession
 * Description: Defines the lightweight session helpers used by the landing-page login flow.
 */

import { cookies } from "next/headers";
import { z } from "zod";

export const authCookieName = "bob-market-session";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid work email."),
  password: z.string().min(8, "Use at least 8 characters.")
});

const authSessionSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  initials: z.string().min(1).max(3),
  workspace: z.string().min(1),
  role: z.string().min(1)
});

export type LoginInput = z.infer<typeof loginSchema>;
export type AuthSession = z.infer<typeof authSessionSchema>;

function toTitleCase(value: string): string {
  return value
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((part) => `${part.slice(0, 1).toUpperCase()}${part.slice(1).toLowerCase()}`)
    .join(" ");
}

function deriveDisplayName(email: string): string {
  const localPart = email.split("@")[0] ?? "workspace member";
  const normalizedName = toTitleCase(localPart.replace(/\./g, " "));

  return normalizedName || "Workspace Member";
}

function deriveInitials(name: string): string {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.slice(0, 1).toUpperCase())
    .join("");

  return initials || "BM";
}

function deriveWorkspace(email: string): string {
  const domain = email.split("@")[1] ?? "bobsmarket.dev";
  const workspaceLabel = toTitleCase((domain.split(".")[0] ?? domain).replace(/\./g, " "));

  return workspaceLabel ? `${workspaceLabel} Workspace` : "Bob's Market Workspace";
}

/** Builds the signed-in viewer payload from validated login input. */
export function buildSession(input: LoginInput): AuthSession {
  const name = deriveDisplayName(input.email);

  return {
    email: input.email,
    name,
    initials: deriveInitials(name),
    workspace: deriveWorkspace(input.email),
    role: "Workspace Member"
  };
}

/** Reads the active viewer session from the server cookie store. */
export async function readSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const rawValue = cookieStore.get(authCookieName)?.value;

  if (!rawValue) {
    return null;
  }

  try {
    const parsedValue = JSON.parse(rawValue) as unknown;
    const session = authSessionSchema.safeParse(parsedValue);

    return session.success ? session.data : null;
  } catch {
    return null;
  }
}

/** Persists the active viewer session using an HTTP-only cookie. */
export async function setSession(session: AuthSession): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(authCookieName, JSON.stringify(session), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12
  });
}

/** Clears the active viewer session cookie. */
export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete(authCookieName);
}
