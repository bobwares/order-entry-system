/**
 * App: Landing Page
 * Package: landing-page
 * File: social-proof.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: SocialProof
 * Description: Renders testimonial cards for trust and social proof.
 */

import type { ReactElement } from "react";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/site-data";

/** Displays developer testimonials in a responsive quote grid. */
export function SocialProof(): ReactElement {
  return (
    <section className="section-shell pt-24" id="social-proof">
      <div className="mb-10 text-center">
        <p className="section-kicker">Social proof</p>
        <h2 className="section-heading mt-4">What Developers Are Saying</h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6" key={testimonial.quote}>
            <div className="flex items-center gap-1 text-emerald-300">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star className="h-4 w-4 fill-current" key={`${testimonial.initials}-${index}`} />
              ))}
            </div>
            <p className="mt-5 text-lg leading-8 text-slate-100">&ldquo;{testimonial.quote}&rdquo;</p>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-indigo-300/18 bg-indigo-400/12 font-semibold text-indigo-100">
                {testimonial.initials}
              </div>
              <div>
                <p className="font-medium text-white">{testimonial.role}</p>
                <p className="text-sm text-slate-400">@ {testimonial.company}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
