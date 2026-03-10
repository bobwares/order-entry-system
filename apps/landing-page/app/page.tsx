/**
 * App: Landing Page
 * Package: landing-page
 * File: page.tsx
 * Version: 0.2.0
 * Turns: 11, 14
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T16:20:43Z
 * Exports: default, HomePage
 * Description: Composes the public or authenticated Bob's Market landing page based on the active session.
 */

import type { ReactElement } from "react";
import { AuthenticatedHome } from "@/components/landing/authenticated-home";
import { Categories } from "@/components/landing/categories";
import { FeaturedPatterns } from "@/components/landing/featured-patterns";
import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { SocialProof } from "@/components/landing/social-proof";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { readSession } from "@/lib/auth";

/** Renders the public or signed-in Bob's Market landing page. */
export default async function HomePage(): Promise<ReactElement> {
  const session = await readSession();

  return (
    <div className="relative isolate overflow-hidden">
      <Header session={session} />
      {session ? (
        <AuthenticatedHome session={session} />
      ) : (
        <main className="pb-16">
          <Hero />
          <FeaturedPatterns />
          <Categories />
          <HowItWorks />
          <SocialProof />
          <FinalCta />
        </main>
      )}
      <Footer />
    </div>
  );
}
