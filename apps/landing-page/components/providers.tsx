/**
 * App: Landing Page
 * Package: landing-page
 * File: providers.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: Providers
 * Description: Mounts client-only UI providers needed by the landing page shell.
 */

"use client";

import type { ReactElement, ReactNode } from "react";
import { Toaster } from "sonner";

type ProvidersProps = {
  children: ReactNode;
};

/** Wraps the app tree with client-side providers such as toast notifications. */
export function Providers({ children }: ProvidersProps): ReactElement {
  return (
    <>
      {children}
      <Toaster
        closeButton
        position="top-right"
        richColors
        toastOptions={{
          className:
            "border border-white/10 bg-slate-950/95 text-slate-50 shadow-[0_18px_50px_rgba(15,23,42,0.55)]"
        }}
      />
    </>
  );
}
