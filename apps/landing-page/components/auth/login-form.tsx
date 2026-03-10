/**
 * App: Landing Page
 * Package: landing-page
 * File: login-form.tsx
 * Version: 0.1.0
 * Turns: 14
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T16:20:43Z
 * Exports: LoginForm
 * Description: Renders the validated login form used to unlock the authenticated landing page prototype.
 */

"use client";

import type { ReactElement } from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { loginAction, type LoginActionState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: LoginActionState = {
  message: null,
  fieldErrors: {}
};

function SubmitButton(): ReactElement {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full" disabled={pending} size="lg" type="submit">
      {pending ? "Opening workspace..." : "Login"}
    </Button>
  );
}

/** Renders the login form with inline validation feedback and session-creation messaging. */
export function LoginForm(): ReactElement {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-100" htmlFor="email">
          Work email
        </label>
        <Input autoComplete="email" id="email" name="email" placeholder="architect@northwind.dev" type="email" />
        {state.fieldErrors.email?.[0] ? (
          <p className="text-sm text-rose-300" role="alert">
            {state.fieldErrors.email[0]}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-100" htmlFor="password">
          Password
        </label>
        <Input
          autoComplete="current-password"
          id="password"
          name="password"
          placeholder="Use at least 8 characters"
          type="password"
        />
        {state.fieldErrors.password?.[0] ? (
          <p className="text-sm text-rose-300" role="alert">
            {state.fieldErrors.password[0]}
          </p>
        ) : null}
      </div>

      <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300/78">
        Prototype auth: any valid email and any password with at least 8 characters will create a local session cookie for
        this demo workspace.
      </div>

      {state.message ? (
        <p className="rounded-2xl border border-rose-300/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100" role="alert">
          {state.message}
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
