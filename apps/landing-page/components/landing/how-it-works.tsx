/**
 * App: Landing Page
 * Package: landing-page
 * File: how-it-works.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: HowItWorks
 * Description: Explains the Bob's Market workflow from discovery to faster implementation.
 */

import type { ReactElement } from "react";
import { workflowSteps } from "@/lib/site-data";

/** Renders the four-step workflow section. */
export function HowItWorks(): ReactElement {
  return (
    <section className="section-shell pt-24" id="how-it-works">
      <div className="mb-10 text-center">
        <p className="section-kicker">Adoption workflow</p>
        <h2 className="section-heading mt-4">Accelerate Your Development</h2>
        <p className="section-copy mx-auto mt-4 max-w-3xl">
          Move from discovery to implementation with patterns designed to shorten the path between architectural intent and working
          software.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {workflowSteps.map((step) => {
          const Icon = step.icon;

          return (
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6" key={step.title}>
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-[1.25rem] border border-emerald-300/18 bg-emerald-400/12 text-emerald-100">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300/76">{step.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
