/**
 * App: Landing Page
 * Package: landing-page
 * File: newsletter-form.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: NewsletterForm
 * Description: Implements the validated newsletter signup form and success toast behavior.
 */

"use client";

import type { ReactElement } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info, LoaderCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tooltip } from "@/components/ui/tooltip";

const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required.").email("Enter a valid email address.")
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

/** Renders the newsletter form with zod validation and toast-based submission feedback. */
export function NewsletterForm(): ReactElement {
  const form = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: ""
    }
  });

  async function handleSubmit(values: NewsletterValues): Promise<void> {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 900);
    });

    toast.success(`Subscribed ${values.email}`, {
      description: "You will get updates on new patterns and releases."
    });

    form.reset();
  }

  const emailError = form.formState.errors.email?.message;

  return (
    <form className="space-y-4" id="newsletter" onSubmit={form.handleSubmit(handleSubmit)}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">Newsletter</h3>
          <p className="mt-1 text-sm text-slate-400">Get updates on new patterns and releases.</p>
        </div>
        <Tooltip content="Get updates on new patterns & releases">
          <button
            aria-label="Newsletter info"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
            type="button"
          >
            <Info className="h-4 w-4" />
          </button>
        </Tooltip>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <div>
          <Input
            aria-invalid={Boolean(emailError)}
            aria-label="Email address"
            placeholder="Email address"
            type="email"
            {...form.register("email")}
          />
          {emailError ? <p className="mt-2 text-sm text-rose-300">{emailError}</p> : null}
        </div>

        <Button className="sm:self-start" disabled={form.formState.isSubmitting} type="submit">
          {form.formState.isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Subscribe
        </Button>
      </div>
    </form>
  );
}
