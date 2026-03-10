/**
 * App: Landing Page
 * Package: landing-page
 * File: featured-patterns.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: FeaturedPatterns
 * Description: Renders the featured pattern card grid and mobile scroller.
 */

import type { ReactElement } from "react";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip } from "@/components/ui/tooltip";
import { featuredPatterns } from "@/lib/site-data";

/** Displays the featured patterns collection with stack badges and difficulty tooltips. */
export function FeaturedPatterns(): ReactElement {
  return (
    <section className="section-shell pt-24" id="featured-patterns">
      <div className="mb-10 text-center">
        <p className="section-kicker">Curated starters</p>
        <h2 className="section-heading mt-4">Featured Patterns</h2>
        <p className="section-copy mx-auto mt-4 max-w-3xl">
          Start with the patterns that teams reach for most often when they need confidence, speed, and clean implementation
          boundaries.
        </p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible xl:grid-cols-4">
        {featuredPatterns.map((pattern) => {
          const Icon = pattern.icon;

          return (
            <Card className="min-w-[19rem] md:min-w-0" key={pattern.title}>
              <CardHeader>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-[1.25rem] border border-indigo-300/15 bg-indigo-400/10 text-indigo-100">
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle>{pattern.title}</CardTitle>
                <CardDescription>{pattern.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {pattern.stack.map((badge) => (
                    <span
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-200"
                      key={badge}
                    >
                      {badge}
                    </span>
                  ))}
                  <Tooltip content="Recommended experience level">
                    <span className="cursor-default rounded-full border border-emerald-300/18 bg-emerald-400/12 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-emerald-100">
                      Difficulty: {pattern.difficulty}
                    </span>
                  </Tooltip>
                </div>
              </CardContent>

              <CardFooter>
                <a className={buttonVariants({ variant: "outline" })} href={pattern.href}>
                  View Pattern <ArrowRight className="h-4 w-4" />
                </a>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
