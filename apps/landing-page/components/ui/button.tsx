/**
 * App: Landing Page
 * Package: landing-page
 * File: button.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: Button, buttonVariants
 * Description: Provides reusable button styles that mirror the shadcn button API shape.
 */

import type { ButtonHTMLAttributes, ReactElement } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "default" | "lg";

type ButtonVariantOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonVariantOptions & {
    className?: string;
  };

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-indigo-500 text-white shadow-[0_14px_35px_rgba(99,102,241,0.35)] hover:bg-indigo-400 focus-visible:ring-indigo-300",
  secondary:
    "bg-emerald-400/15 text-emerald-100 hover:bg-emerald-400/20 focus-visible:ring-emerald-300",
  outline:
    "border border-white/15 bg-white/5 text-slate-100 hover:border-indigo-300/40 hover:bg-white/10 focus-visible:ring-indigo-300",
  ghost:
    "bg-transparent text-slate-200 hover:bg-white/8 focus-visible:ring-slate-300"
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  default: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base"
};

/** Returns the composed class string for a button variant and size. */
export function buttonVariants({
  variant = "primary",
  size = "default"
}: ButtonVariantOptions = {}): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-60",
    variantClasses[variant],
    sizeClasses[size]
  );
}

/** Renders a styled button with shared landing-page interaction states. */
export function Button({
  className,
  size = "default",
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps): ReactElement {
  return <button className={cn(buttonVariants({ variant, size }), className)} type={type} {...props} />;
}
