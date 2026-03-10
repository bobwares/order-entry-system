/**
 * App: Landing Page
 * Package: landing-page
 * File: trust-badges.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: TrustBadges
 * Description: Renders the lightweight technology and credibility badge row below the hero.
 */

import type { ReactElement } from "react";
import { trustBadges } from "@/lib/site-data";

/** Displays the landing-page trust badge row. */
export function TrustBadges(): ReactElement {
  return (
    <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
      {trustBadges.map((badge) => (
        <span
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 shadow-[0_12px_25px_rgba(15,23,42,0.18)]"
          key={badge.label}
        >
          {badge.label}
        </span>
      ))}
    </div>
  );
}
