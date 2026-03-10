/**
 * App: Landing Page
 * Package: landing-page
 * File: hero.tsx
 * Version: 0.2.0
 * Turns: 11, 14
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T16:20:43Z
 * Exports: Hero
 * Description: Renders the public hero section with marketing CTAs and a path into the authenticated workspace.
 */

import type { ReactElement } from "react";
import { ArrowRight, CheckCircle2, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { heroStats } from "@/lib/site-data";
import { TrustBadges } from "./trust-badges";

/** Renders the landing-page hero with primary actions and marketplace preview cards. */
export function Hero(): ReactElement {
  return (
    <section className="section-shell pt-8 sm:pt-10 lg:pt-12">
      <div className="surface-panel grid-fade relative overflow-hidden px-6 py-10 sm:px-8 lg:min-h-[82vh] lg:px-12 lg:py-14">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/45 to-transparent" />
        <div className="absolute -left-16 top-20 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -right-12 bottom-12 h-56 w-56 rounded-full bg-emerald-400/14 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="reveal-up text-center lg:text-left">
            <p className="section-kicker">Blueprint marketplace for implementation teams</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Discover &amp; Adopt <span className="text-gradient">Proven Application Patterns</span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300/80 lg:mx-0 lg:text-xl">
              The curated marketplace for battle-tested implementation patterns, architectures, templates, and blueprints built for
              developers and teams shipping real systems.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Tooltip content="Browse free patterns instantly">
                <a className={buttonVariants({ size: "lg" })} href="#featured-patterns">
                  Browse Patterns <ArrowRight className="h-4 w-4" />
                </a>
              </Tooltip>
              <Tooltip content="Login to unlock the authenticated landing page demo">
                <a className={buttonVariants({ variant: "outline", size: "lg" })} href="/login">
                  Login to Workspace
                </a>
              </Tooltip>
            </div>

            <p className="mt-8 text-sm text-slate-400">
              Trusted by 1,200+ developers · 450+ patterns · Next.js · NestJS · DDD · and more
            </p>

            <div className="mt-6">
              <TrustBadges />
            </div>
          </div>

          <div className="relative reveal-up lg:justify-self-end">
            <div className="animate-float-slow rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-[0_30px_90px_rgba(15,23,42,0.48)] backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-indigo-200/75">Marketplace pulse</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Pattern adoption snapshot</h2>
                </div>
                <span className="rounded-full border border-emerald-300/20 bg-emerald-400/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-100">
                  Live
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4" key={stat.label}>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{stat.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
                <div className="rounded-[1.75rem] border border-indigo-300/15 bg-indigo-400/8 p-5">
                  <div className="mb-4 inline-flex rounded-2xl border border-indigo-300/20 bg-indigo-400/12 p-3 text-indigo-100">
                    <Layers3 className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Inside every premium pack</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300/78">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300" />
                      Detailed docs, code snippets, diagrams, and pros/cons.
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300" />
                      Stack notes for Next.js, NestJS, DDD, queues, and storage.
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300" />
                      Download, copy, or generate-ready building blocks.
                    </li>
                  </ul>
                </div>

                <div className="grid gap-4">
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                    <div className="mb-3 inline-flex rounded-2xl border border-white/10 bg-white/8 p-2 text-indigo-100">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <p className="text-sm font-semibold text-white">Security-aware</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300/75">
                      Patterns call out auth, tenancy, and operational risks before implementation starts.
                    </p>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                    <div className="mb-3 inline-flex rounded-2xl border border-white/10 bg-white/8 p-2 text-emerald-100">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <p className="text-sm font-semibold text-white">Fast to adopt</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300/75">
                      Move from idea to an intentional implementation shape without burning cycles on generic scaffolds.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
