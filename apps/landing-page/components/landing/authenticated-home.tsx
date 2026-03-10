/**
 * App: Landing Page
 * Package: landing-page
 * File: authenticated-home.tsx
 * Version: 0.1.0
 * Turns: 14
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T16:20:43Z
 * Exports: AuthenticatedHome
 * Description: Renders the signed-in landing experience with workspace highlights, recommendations, and recent activity.
 */

import type { ReactElement } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FolderKanban,
  Layers3,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { AuthSession } from "@/lib/auth";
import { featuredPatterns, workflowSteps } from "@/lib/site-data";

type AuthenticatedHomeProps = {
  session: AuthSession;
};

const workspaceCards = [
  {
    title: "Saved pattern packs",
    value: "12",
    summary: "Pinned blueprints ready for design review and implementation planning.",
    icon: Layers3
  },
  {
    title: "Review queue",
    value: "4",
    summary: "Architectural decisions waiting for alignment before the next sprint starts.",
    icon: FolderKanban
  },
  {
    title: "Security checks",
    value: "9",
    summary: "Reusable auth and tenancy safeguards attached to your active workspace kits.",
    icon: ShieldCheck
  }
];

const quickActions = [
  "Resume the modular order-entry blueprint review",
  "Compare auth gateway options for internal tools",
  "Open the latest monorepo rollout checklist"
];

const activityFeed = [
  {
    title: "DDD Order Entry Monorepo",
    detail: "Synced into your implementation shortlist with the latest Turbo workspace notes.",
    age: "12m ago"
  },
  {
    title: "Secure Auth Gateway Blueprint",
    detail: "Flagged for policy review after the team added MFA and audit requirements.",
    age: "48m ago"
  },
  {
    title: "Composable Frontend Platform Kit",
    detail: "Shared to your delivery squad with SSR loading strategy highlights.",
    age: "2h ago"
  }
];

/** Renders the post-login landing page tailored to the active workspace session. */
export function AuthenticatedHome({ session }: AuthenticatedHomeProps): ReactElement {
  return (
    <main className="section-shell pb-16 pt-8 sm:pt-10 lg:pt-12">
      <section className="surface-panel grid-fade relative overflow-hidden px-6 py-10 sm:px-8 lg:px-12 lg:py-12" id="workspace">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/45 to-transparent" />
        <div className="absolute -left-12 top-12 h-44 w-44 rounded-full bg-emerald-400/16 blur-3xl" />
        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-indigo-500/18 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="reveal-up">
            <p className="section-kicker">Authenticated workspace</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Welcome back, <span className="text-gradient">{session.name}</span>.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300/82">
              You&apos;re signed into {session.workspace}. Your saved patterns, rollout playbooks, and implementation shortcuts
              are ready to pick up where the last architecture review left off.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a className={buttonVariants({ size: "lg" })} href="#recommendations">
                Open recommendations <ArrowRight className="h-4 w-4" />
              </a>
              <a className={buttonVariants({ size: "lg", variant: "outline" })} href="#activity">
                Review recent activity
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300/76">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">{session.email}</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">{session.role}</span>
            </div>
          </div>

          <div className="reveal-up rounded-[2rem] border border-white/10 bg-slate-950/65 p-5 shadow-[0_28px_80px_rgba(15,23,42,0.48)]">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/75">Workspace pulse</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">What moved since your last visit</h2>
              </div>
              <span className="rounded-full border border-emerald-300/20 bg-emerald-400/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-100">
                Active
              </span>
            </div>

            <div className="mt-5 grid gap-4">
              {workspaceCards.map((card) => (
                <article className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4" key={card.title}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{card.title}</p>
                      <p className="mt-3 text-3xl font-semibold text-white">{card.value}</p>
                    </div>
                    <span className="inline-flex rounded-2xl border border-white/10 bg-white/8 p-3 text-indigo-100">
                      <card.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300/76">{card.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]" id="recommendations">
        <div className="surface-panel p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="section-kicker">Quick actions</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Next best moves for this workspace</h2>
            </div>
            <span className="inline-flex rounded-2xl border border-white/10 bg-white/8 p-3 text-emerald-100">
              <Sparkles className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-6 space-y-3">
            {quickActions.map((item) => (
              <div className="flex items-start gap-3 rounded-[1.5rem] border border-white/10 bg-white/5 p-4" key={item}>
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-300" />
                <p className="text-sm leading-6 text-slate-200/85">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-panel p-6">
          <p className="section-kicker">Recommended patterns</p>
          <div className="mt-3 flex items-center justify-between gap-4">
            <h2 className="text-3xl font-semibold tracking-tight text-white">High-signal kits for your team</h2>
            <span className="inline-flex rounded-2xl border border-white/10 bg-white/8 p-3 text-indigo-100">
              <Workflow className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-6 grid gap-4">
            {featuredPatterns.slice(0, 3).map((pattern) => (
              <article className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5" key={pattern.title}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">{pattern.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300/76">{pattern.description}</p>
                  </div>
                  <span className="inline-flex rounded-2xl border border-white/10 bg-white/8 p-3 text-indigo-100">
                    <pattern.icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {pattern.stack.map((tag) => (
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]" id="activity">
        <div className="surface-panel p-6">
          <p className="section-kicker">Recent activity</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Signals from your saved work</h2>

          <div className="mt-6 space-y-4">
            {activityFeed.map((item) => (
              <article className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4" key={item.title}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300/76">{item.detail}</p>
                  </div>
                  <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                    <Clock3 className="h-4 w-4" />
                    {item.age}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="surface-panel p-6" id="playbooks">
          <p className="section-kicker">Rollout playbooks</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Implementation rhythm after sign-in</h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {workflowSteps.map((step, index) => (
              <article className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5" key={step.title}>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex rounded-2xl border border-white/10 bg-white/8 p-3 text-emerald-100">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs uppercase tracking-[0.25em] text-slate-400">Step {index + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300/76">{step.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-[1.75rem] border border-indigo-300/15 bg-indigo-400/8 p-5">
            <div className="flex items-start gap-4">
              <span className="inline-flex rounded-2xl border border-indigo-300/20 bg-indigo-400/12 p-3 text-indigo-100">
                <Rocket className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Delivery shortcut</p>
                <p className="mt-2 text-sm leading-6 text-slate-300/78">
                  Your current shortlist is already aligned to order-entry and auth-heavy implementations, so the next team review
                  can start from concrete app boundaries instead of a blank whiteboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
