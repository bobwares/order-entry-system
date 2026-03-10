/**
 * App: Landing Page
 * Package: landing-page
 * File: page.tsx
 * Version: 0.1.0
 * Turns: 14
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T16:20:43Z
 * Exports: metadata, default, LoginPage
 * Description: Renders the login screen that unlocks the authenticated landing-page workspace.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactElement } from "react";
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";
import { buttonVariants } from "@/components/ui/button";
import { readSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Bob's Market Login",
  description: "Sign in to unlock the authenticated Bob's Market landing page workspace."
};

const unlockItems = [
  "Recommended pattern packs aligned to the signed-in workspace",
  "Saved implementation checklists and review queue context",
  "Recent architecture activity tailored to your team"
];

/** Renders the login page and redirects signed-in visitors back to the authenticated home. */
export default async function LoginPage(): Promise<ReactElement> {
  const session = await readSession();

  if (session) {
    redirect("/");
  }

  return (
    <main className="section-shell flex min-h-screen items-center py-10">
      <div className="grid w-full gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <section className="surface-panel grid-fade relative overflow-hidden px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/45 to-transparent" />
          <div className="absolute -left-12 top-12 h-44 w-44 rounded-full bg-indigo-500/18 blur-3xl" />

          <div className="relative">
            <Link className={buttonVariants({ variant: "ghost", size: "sm" })} href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to public landing page
            </Link>

            <p className="section-kicker mt-8">Workspace access</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Login to open the <span className="text-gradient">authenticated landing page</span>.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300/82">
              This prototype uses a lightweight local session so you can move between the public marketing surface and the
              member-style workspace without standing up a separate identity provider.
            </p>

            <div className="mt-8 grid gap-4">
              {unlockItems.map((item) => (
                <div className="flex items-start gap-3 rounded-[1.5rem] border border-white/10 bg-white/5 p-4" key={item}>
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-300" />
                  <p className="text-sm leading-6 text-slate-200/84">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <article className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <Sparkles className="h-5 w-5 text-emerald-200" />
                <p className="mt-4 text-sm font-semibold text-white">Faster resume</p>
                <p className="mt-2 text-sm leading-6 text-slate-300/76">Jump back into saved kits instead of re-scanning the catalog.</p>
              </article>
              <article className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <Workflow className="h-5 w-5 text-indigo-100" />
                <p className="mt-4 text-sm font-semibold text-white">Aligned playbooks</p>
                <p className="mt-2 text-sm leading-6 text-slate-300/76">Keep recommendations tied to the active implementation flow.</p>
              </article>
              <article className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <ShieldCheck className="h-5 w-5 text-emerald-200" />
                <p className="mt-4 text-sm font-semibold text-white">Scoped access</p>
                <p className="mt-2 text-sm leading-6 text-slate-300/76">Prototype cookies keep the signed-in state isolated to this browser.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="surface-panel px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-xl">
            <p className="section-kicker">Sign in</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Start a member-style session</h2>
            <p className="mt-4 text-base leading-7 text-slate-300/78">
              Use a work email and a password with at least 8 characters. The app will create a local session and route you to the
              authenticated landing page.
            </p>

            <div className="mt-8">
              <LoginForm />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
