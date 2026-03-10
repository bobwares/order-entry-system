/**
 * App: Landing Page
 * Package: landing-page
 * File: input.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: Input
 * Description: Provides the shared text input styling used in the header and newsletter form.
 */

import type { InputHTMLAttributes, ReactElement } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
};

/** Renders a styled text input with dark-mode focus states. */
export function Input({ className, type = "text", ...props }: InputProps): ReactElement {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-full border border-white/10 bg-white/5 px-4 text-sm text-slate-50 placeholder:text-slate-400/80 outline-none transition duration-200 focus:border-indigo-300/50 focus:bg-white/8 focus:ring-2 focus:ring-indigo-400/25",
        className
      )}
      type={type}
      {...props}
    />
  );
}
