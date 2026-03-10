/**
 * App: Landing Page
 * Package: landing-page
 * File: site-data.ts
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: heroStats, trustBadges, featuredPatterns, categories, workflowSteps, testimonials
 * Description: Defines the static marketing data rendered across the landing page.
 */

import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  Code2,
  Database,
  Globe,
  Layers3,
  LockKeyhole,
  Network,
  Rocket,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Workflow
} from "lucide-react";

export type HeroStat = {
  label: string;
  value: string;
};

export type TrustBadge = {
  label: string;
};

export type FeaturedPattern = {
  title: string;
  description: string;
  stack: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  icon: LucideIcon;
  href: string;
};

export type Category = {
  title: string;
  summary: string;
  icon: LucideIcon;
};

export type WorkflowStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Testimonial = {
  quote: string;
  role: string;
  company: string;
  initials: string;
};

export const heroStats: HeroStat[] = [
  { label: "Pattern packs", value: "450+" },
  { label: "Teams accelerated", value: "1,200+" },
  { label: "Stack combinations", value: "38" }
];

export const trustBadges: TrustBadge[] = [
  { label: "Next.js" },
  { label: "NestJS" },
  { label: "DDD" },
  { label: "Monorepo" },
  { label: "Event Driven" },
  { label: "Security Ready" }
];

export const featuredPatterns: FeaturedPattern[] = [
  {
    title: "Event Sourcing + CQRS in NestJS",
    description:
      "A battle-tested backbone for audit-heavy domains with asynchronous projections and operational guardrails built in.",
    stack: ["NestJS", "PostgreSQL", "TypeScript"],
    difficulty: "Intermediate",
    icon: Workflow,
    href: "#final-cta"
  },
  {
    title: "DDD Order Entry Monorepo",
    description:
      "A modular full-stack workspace that keeps aggregates, APIs, workers, and UI slices aligned without leaking boundaries.",
    stack: ["Next.js", "NestJS", "Turbo"],
    difficulty: "Advanced",
    icon: Layers3,
    href: "#featured-patterns"
  },
  {
    title: "Secure Auth Gateway Blueprint",
    description:
      "Pre-wired session, token rotation, RBAC, and observability patterns for internal platforms and customer-facing apps.",
    stack: ["OAuth", "Redis", "Telemetry"],
    difficulty: "Intermediate",
    icon: LockKeyhole,
    href: "#categories"
  },
  {
    title: "Composable Frontend Platform Kit",
    description:
      "A shippable UI foundation with feature flags, design tokens, and resilient data-loading seams for large teams.",
    stack: ["React", "Design Tokens", "SSR"],
    difficulty: "Beginner",
    icon: Sparkles,
    href: "#how-it-works"
  }
];

export const categories: Category[] = [
  {
    title: "Architecture Patterns",
    summary: "Blueprints for layered, hexagonal, modular-monolith, and event-driven systems.",
    icon: Blocks
  },
  {
    title: "Frontend Patterns",
    summary: "Scalable app shells, dashboard systems, loading strategies, and component architecture.",
    icon: Code2
  },
  {
    title: "Backend Patterns",
    summary: "Service boundaries, transactional workflows, job orchestration, and APIs that age well.",
    icon: ServerCog
  },
  {
    title: "Domain-Driven Design",
    summary: "Aggregates, value objects, ubiquitous language, and domain service implementations.",
    icon: Network
  },
  {
    title: "Microservices",
    summary: "Operational patterns for decomposition, messaging, resilience, and service contracts.",
    icon: Globe
  },
  {
    title: "Security & Auth",
    summary: "Threat-aware auth, tenancy, policy enforcement, and security-by-default checklists.",
    icon: ShieldCheck
  },
  {
    title: "Data & Storage",
    summary: "Schema strategies, migrations, read models, and data lifecycle patterns for scale.",
    icon: Database
  },
  {
    title: "Monorepo & Tooling",
    summary: "Workspace architecture, CI boundaries, package design, and developer-experience accelerators.",
    icon: Rocket
  }
];

export const workflowSteps: WorkflowStep[] = [
  {
    title: "Discover",
    description: "Search curated real-world patterns filtered by domain, tech stack, and team maturity.",
    icon: Sparkles
  },
  {
    title: "Preview",
    description: "Inspect architecture notes, code snippets, diagrams, and trade-offs before you adopt anything.",
    icon: Layers3
  },
  {
    title: "Adopt",
    description: "Download assets, copy targeted slices, or adapt a CLI-ready scaffold into your own workspace.",
    icon: Workflow
  },
  {
    title: "Implement Faster",
    description: "Skip boilerplate, keep boundaries intact, and avoid expensive rebuilds after the first sprint.",
    icon: Rocket
  }
];

export const testimonials: Testimonial[] = [
  {
    quote: "Bob's Market saved our team weeks on the initial DDD setup.",
    role: "Senior Developer",
    company: "TechCo",
    initials: "TC"
  },
  {
    quote:
      "The pattern previews made architecture review faster because the trade-offs were already laid out for us.",
    role: "Platform Lead",
    company: "Northwind Labs",
    initials: "NL"
  },
  {
    quote:
      "We adopted the monorepo and auth blueprints in two days instead of spending another month debating structure.",
    role: "Engineering Manager",
    company: "Summit Systems",
    initials: "SS"
  }
];
