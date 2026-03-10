/**
 * App: Landing Page
 * Package: landing-page
 * File: footer.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: Footer
 * Description: Renders the footer with resource links, social links, and newsletter signup.
 */

import type { ReactElement } from "react";
import { Github, MessageCircle, Send, ShieldCheck } from "lucide-react";
import { NewsletterForm } from "@/components/landing/newsletter-form";

const footerLinks = [
  { label: "About", href: "#how-it-works" },
  { label: "Terms", href: "#final-cta" },
  { label: "Privacy", href: "#featured-patterns" },
  { label: "Contact", href: "#newsletter" }
];

/** Renders the site footer and newsletter subscription area. */
export function Footer(): ReactElement {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 pb-10 pt-16">
      <div className="section-shell">
        <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.35)] backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
          <div className="space-y-8">
            <div className="max-w-xl space-y-4">
              <p className="section-kicker">Keep in the loop</p>
              <h2 className="section-heading">Ship better architecture choices with less upfront churn.</h2>
              <p className="section-copy">
                Bob&apos;s Market curates implementation patterns, working slices, and architectural blueprints that help teams move from
                debate to delivery faster.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5">
                <div className="mb-3 inline-flex rounded-2xl border border-emerald-300/20 bg-emerald-400/12 p-3 text-emerald-100">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">Production-minded by default</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300/75">
                  Patterns come with trade-offs, scaling notes, and implementation guidance instead of generic diagrams.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5">
                <div className="mb-3 inline-flex rounded-2xl border border-indigo-300/20 bg-indigo-400/12 p-3 text-indigo-100">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">Built for working teams</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300/75">
                  Use the marketplace to shortcut scaffolding, architecture reviews, and the first sprint of delivery.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-5">
            <div className="flex flex-wrap items-center gap-3">
              {footerLinks.map((item) => (
                <a
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-indigo-300/35 hover:bg-white/7"
                  href={item.href}
                  key={item.label}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <a
                aria-label="GitHub"
                className="rounded-full border border-white/10 p-3 transition hover:border-white/25 hover:bg-white/8"
                href="https://github.com"
                rel="noreferrer"
                target="_blank"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                aria-label="X"
                className="rounded-full border border-white/10 p-3 transition hover:border-white/25 hover:bg-white/8"
                href="https://x.com"
                rel="noreferrer"
                target="_blank"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                aria-label="Discord"
                className="rounded-full border border-white/10 p-3 transition hover:border-white/25 hover:bg-white/8"
                href="https://discord.com"
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>

            <NewsletterForm />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Bob&apos;s Market</p>
          <p>Discover, preview, and adopt proven implementation patterns faster.</p>
        </div>
      </div>
    </footer>
  );
}
