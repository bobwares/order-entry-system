/**
 * App: Landing Page
 * Package: landing-page
 * File: card.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter
 * Description: Supplies composable card primitives used across the marketing sections.
 */

import type { HTMLAttributes, ReactElement } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement>;

/** Wraps content in a shared elevated card shell. */
export function Card({ className, ...props }: CardProps): ReactElement {
  return (
    <div
      className={cn(
        "rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(15,23,42,0.35)]",
        className
      )}
      {...props}
    />
  );
}

/** Renders the heading container for a card. */
export function CardHeader({ className, ...props }: CardProps): ReactElement {
  return <div className={cn("flex flex-col gap-3", className)} {...props} />;
}

/** Renders the title text for a card. */
export function CardTitle({ className, ...props }: CardProps): ReactElement {
  return <h3 className={cn("text-xl font-semibold tracking-tight text-white", className)} {...props} />;
}

/** Renders the supporting description text for a card. */
export function CardDescription({ className, ...props }: CardProps): ReactElement {
  return <p className={cn("text-sm leading-6 text-slate-300/78", className)} {...props} />;
}

/** Renders the main body content area for a card. */
export function CardContent({ className, ...props }: CardProps): ReactElement {
  return <div className={cn("mt-5", className)} {...props} />;
}

/** Renders the footer area for a card. */
export function CardFooter({ className, ...props }: CardProps): ReactElement {
  return <div className={cn("mt-6 flex items-center justify-between gap-3", className)} {...props} />;
}
