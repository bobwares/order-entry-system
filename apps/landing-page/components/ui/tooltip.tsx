/**
 * App: Landing Page
 * Package: landing-page
 * File: tooltip.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: Tooltip
 * Description: Provides a lightweight tooltip wrapper with delayed reveal behavior.
 */

import type { ReactElement, ReactNode } from "react";
import { cn } from "@/lib/utils";

type TooltipProps = {
  children: ReactNode;
  content: string;
  side?: "top" | "bottom";
  className?: string;
};

/** Displays tooltip content after a short hover or focus delay. */
export function Tooltip({
  children,
  content,
  side = "top",
  className
}: TooltipProps): ReactElement {
  return (
    <div className={cn("group/tooltip relative inline-flex", className)}>
      {children}
      <span
        className={cn(
          "pointer-events-none absolute left-1/2 z-30 w-max max-w-64 -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-950/96 px-3 py-2 text-xs leading-5 text-slate-100 opacity-0 shadow-2xl transition-all duration-200 ease-out group-hover/tooltip:opacity-100 group-hover/tooltip:delay-300 group-focus-within/tooltip:opacity-100 group-focus-within/tooltip:delay-300",
          side === "top" ? "bottom-full mb-3 translate-y-1 group-hover/tooltip:translate-y-0" : "top-full mt-3 -translate-y-1 group-hover/tooltip:translate-y-0"
        )}
        role="tooltip"
      >
        {content}
      </span>
    </div>
  );
}
