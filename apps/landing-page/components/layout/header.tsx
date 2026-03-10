/**
 * App: Landing Page
 * Package: landing-page
 * File: header.tsx
 * Version: 0.2.0
 * Turns: 11, 14
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T16:20:43Z
 * Exports: Header
 * Description: Renders the sticky header for both the public landing page and the authenticated workspace.
 */

"use client";

import Link from "next/link";
import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { Code2, Menu, Search, X } from "lucide-react";
import { logoutAction } from "@/app/actions";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { AuthSession } from "@/lib/auth";
import { cn } from "@/lib/utils";

const marketingNavigationLinks = [
  { href: "#featured-patterns", label: "Patterns" },
  { href: "#categories", label: "Categories" },
  { href: "#final-cta", label: "Pricing" },
  { href: "#social-proof", label: "Blog" },
  { href: "#how-it-works", label: "Docs" }
];

const authenticatedNavigationLinks = [
  { href: "#workspace", label: "Workspace" },
  { href: "#recommendations", label: "Recommendations" },
  { href: "#activity", label: "Activity" },
  { href: "#playbooks", label: "Playbooks" }
];

type HeaderProps = {
  session?: AuthSession | null;
};

/** Renders the responsive top navigation for the public and authenticated landing-page states. */
export function Header({ session = null }: HeaderProps): ReactElement {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isAuthenticated = Boolean(session);
  const navigationLinks = isAuthenticated ? authenticatedNavigationLinks : marketingNavigationLinks;
  const searchPlaceholder = isAuthenticated ? "Search saved patterns and playbooks" : "Search patterns, e.g. DDD Order Entry";
  const searchLabel = isAuthenticated ? "Search your saved patterns" : "Search patterns";

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl">
      <div className="section-shell">
        <div className="flex h-20 items-center justify-between gap-6">
          <Link className="inline-flex items-center gap-3 text-white" href="/">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-300/20 bg-indigo-400/12 text-indigo-100 shadow-[0_12px_35px_rgba(99,102,241,0.22)]">
              <Code2 className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm uppercase tracking-[0.28em] text-indigo-200/80">Marketplace</span>
              <span className="block text-lg font-semibold tracking-tight">Bob&apos;s Market</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {navigationLinks.map((item) => (
              <a
                className="text-sm text-slate-300 transition hover:text-white"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <label className="relative w-72">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input aria-label={searchLabel} className="pl-11" placeholder={searchPlaceholder} />
            </label>
            {isAuthenticated && session ? (
              <>
                <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-2 py-2 text-left">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-400/12 text-sm font-semibold text-emerald-100">
                    {session.initials}
                  </span>
                  <span className="pr-2">
                    <span className="block text-sm font-semibold text-white">{session.name}</span>
                    <span className="block text-xs text-slate-400">{session.workspace}</span>
                  </span>
                </div>
                <form action={logoutAction}>
                  <button className={buttonVariants({ variant: "outline" })} type="submit">
                    Logout
                  </button>
                </form>
              </>
            ) : (
              <>
                <a className={buttonVariants({ variant: "outline" })} href="/login">
                  Login
                </a>
                <a className={buttonVariants({ size: "default" })} href="#final-cta">
                  Sign Up
                </a>
              </>
            )}
          </div>

          <button
            aria-controls="mobile-menu"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 transition hover:bg-white/10 lg:hidden"
            onClick={() => setIsMenuOpen((value) => !value)}
            type="button"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        aria-hidden={!isMenuOpen}
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/96 px-6 pb-10 pt-24 backdrop-blur-2xl transition duration-200 lg:hidden",
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        id="mobile-menu"
      >
        <div className="mx-auto flex h-full max-w-xl flex-col justify-between rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_28px_80px_rgba(15,23,42,0.6)]">
          <div className="space-y-6">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input aria-label={searchLabel} className="pl-11" placeholder={searchPlaceholder} />
            </label>
            <nav aria-label="Mobile primary" className="grid gap-2">
              {navigationLinks.map((item) => (
                <a
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-lg font-medium text-slate-100 transition hover:border-indigo-300/30 hover:bg-white/8"
                  href={item.href}
                  key={item.label}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="grid gap-3">
            {isAuthenticated && session ? (
              <>
                <div className="flex items-center gap-3 rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-400/12 text-sm font-semibold text-emerald-100">
                    {session.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{session.name}</span>
                    <span className="block text-xs text-slate-400">{session.email}</span>
                  </span>
                </div>
                <form action={logoutAction}>
                  <button className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")} type="submit">
                    Logout
                  </button>
                </form>
              </>
            ) : (
              <>
                <a className={buttonVariants({ variant: "outline" })} href="/login" onClick={() => setIsMenuOpen(false)}>
                  Login
                </a>
                <a className={buttonVariants({ size: "lg" })} href="#final-cta" onClick={() => setIsMenuOpen(false)}>
                  Sign Up Free
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
