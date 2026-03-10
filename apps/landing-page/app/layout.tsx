/**
 * App: Landing Page
 * Package: landing-page
 * File: layout.tsx
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: metadata, default, RootLayout
 * Description: Defines the root document shell and SEO metadata for Bob's Market.
 */

import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import type { ReactElement, ReactNode } from "react";
import { Providers } from "@/components/providers";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Bob's Market — Marketplace for Application Implementation Patterns",
  description:
    "Discover, preview and adopt proven application patterns, architectures, templates and blueprints for faster development.",
  openGraph: {
    title: "Bob's Market — Marketplace for Application Implementation Patterns",
    description:
      "Discover, preview and adopt proven application patterns, architectures, templates and blueprints for faster development.",
    type: "website",
    siteName: "Bob's Market"
  },
  twitter: {
    card: "summary_large_image",
    title: "Bob's Market — Marketplace for Application Implementation Patterns",
    description:
      "Discover, preview and adopt proven application patterns, architectures, templates and blueprints for faster development."
  }
};

type RootLayoutProps = {
  children: ReactNode;
};

/** Renders the root document shell for the public landing page. */
export default function RootLayout({ children }: RootLayoutProps): ReactElement {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.variable, geistMono.variable, "min-h-screen bg-slate-950 text-slate-50")}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
