/**
 * App: Landing Page
 * Package: landing-page
 * File: final-cta.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: FinalCta
 * Description: Renders the final call-to-action banner near the end of the landing page.
 */

import type { ReactElement } from "react";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

/** Displays the closing signup CTA with marketing copy and a strong gradient treatment. */
export function FinalCta(): ReactElement {
  return (
    <section className="section-shell pt-24" id="final-cta">
      <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[linear-gradient(135deg,rgba(16,185,129,0.2),rgba(99,102,241,0.28),rgba(15,23,42,0.95))] px-6 py-12 shadow-[0_30px_100px_rgba(15,23,42,0.48)] sm:px-8 lg:px-12">
        <div className="absolute -left-20 top-0 h-48 w-48 rounded-full bg-emerald-300/18 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-indigo-400/24 blur-3xl" />

        <div className="relative mx-auto max-w-3xl text-center">
          <p className="section-kicker">Start now</p>
          <h2 className="section-heading mt-4">Ready to build better software faster?</h2>
          <p className="section-copy mx-auto mt-4 max-w-2xl">
            Get access to battle-tested patterns, implementation blueprints, and curated accelerators that keep your team moving.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Tooltip content="Create a free account and start browsing immediately">
              <a className={buttonVariants({ size: "lg" })} href="#newsletter">
                Get Started — It&apos;s Free <ArrowRight className="h-4 w-4" />
              </a>
            </Tooltip>
          </div>
          <p className="mt-4 text-sm text-slate-200/78">No credit card required. Start browsing instantly.</p>
        </div>
      </div>
    </section>
  );
}
