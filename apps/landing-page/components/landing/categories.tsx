/**
 * App: Landing Page
 * Package: landing-page
 * File: categories.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: Categories
 * Description: Renders the category exploration grid with bold hover states.
 */

import type { ReactElement } from "react";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/site-data";

/** Displays the category grid for browsing pattern families. */
export function Categories(): ReactElement {
  return (
    <section className="section-shell pt-24" id="categories">
      <div className="mb-10 text-center">
        <p className="section-kicker">Explore the catalog</p>
        <h2 className="section-heading mt-4">Explore by Category</h2>
        <p className="section-copy mx-auto mt-4 max-w-3xl">
          Browse patterns by the implementation concern your team needs to unblock first, from architecture foundations to security
          hardening and workspace tooling.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <a
              className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-6 transition duration-200 hover:-translate-y-1.5 hover:border-indigo-300/28 hover:bg-white/7 hover:shadow-[0_26px_65px_rgba(15,23,42,0.38)]"
              href="#featured-patterns"
              key={category.title}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-[1.35rem] border border-white/10 bg-slate-950/65 text-slate-100">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{category.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300/76">{category.summary}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-200 transition group-hover:text-white">
                Explore <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
