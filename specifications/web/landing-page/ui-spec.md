# UI Specification – Landing Page

**Project:** Bob's Market  
**Purpose:** Customer-facing marketplace for application implementation patterns (architectural blueprints, code templates, DDD examples, monorepo setups, etc.)  
**Page:** / (public landing page – no authentication required)  
**Current Date:** March 09, 2026  
**Tech Stack:** Next.js 14+ (App Router), Tailwind CSS, shadcn/ui components, TypeScript

## General Design Principles

- Theme: Dark mode default (support system preference + manual toggle later)
- Primary color: Indigo (#6366f1)
- Accent color: Emerald (#10b981)
- Neutral palette: Cool grays (slate-900 → slate-50)
- Fonts:
    - Body/headings: Inter (sans-serif)
    - Code/monospace: Geist Mono
- Accessibility: WCAG AA contrast ratio, semantic HTML, ARIA labels where needed, full keyboard navigation support
- Performance: Use Next.js <Image> component, lazy loading for below-the-fold sections, font subsetting/optimization
- Input Validation (for any forms, e.g. newsletter):
    - Library: zod + react-hook-form
    - Rules: Email → required + valid format
    - UI: Red error text below field, disable button during submit, loading spinner, success toast (via sonner or shadcn toast)
- Tooltips:
    - Component: shadcn/ui Tooltip
    - Delay: 300ms
    - Style: Dark background, readable text
    - Placement: top or bottom depending on context
    - Examples: on difficulty badges (“Recommended experience level”), tech badges (“Used in X patterns”), CTA buttons (“Browse free patterns instantly”)

## Folder Structure (Relevant to Landing Page)

app/
├── layout.tsx                # Root layout (providers, fonts, theme)
├── page.tsx                  # Landing page (/)
├── globals.css               # Tailwind base + custom styles
components/
├── ui/                       # shadcn/ui components (Button, Card, Input, Tooltip, NavigationMenu, Sheet, etc.)
├── layout/
│   ├── Header.tsx
│   └── Footer.tsx
├── landing/
│   ├── Hero.tsx
│   ├── FeaturedPatterns.tsx
│   ├── Categories.tsx
│   ├── HowItWorks.tsx
│   └── TrustBadges.tsx       # optional
lib/
└── utils.ts                  # cn() helper from shadcn

## Page Sections – Detailed Specification

### 1. Header (Fixed/Sticky Top Bar)

- Height: 64–80px
- Behavior: Fixed top, subtle shadow + backdrop-blur on scroll
- Layout (desktop):
  [Left]   Logo: "Bob's Market" (text + small abstract node/graph icon – use lucide-react Globe or Code)
  [Center] Navigation links: Patterns · Categories · Pricing · Blog · Docs
  (use shadcn NavigationMenu or simple <Link> components)
  [Right]  Search input (placeholder: "Search patterns, e.g. DDD Order Entry")
  Login button (outline variant)
  Sign Up button (primary indigo variant)
- Mobile: Collapse nav into hamburger → full-screen overlay menu (shadcn Sheet)

### 2. Hero Section (~80–90vh)

- Background: Dark gradient (indigo-950 → purple-950 → black) + subtle abstract overlay (CSS gradient + optional SVG nodes/lines or faint code texture)
- Content: Vertically & horizontally centered
  H1 (text-5xl md:text-6xl font-bold tracking-tight):
  Discover & Adopt Proven Application Patterns

  Subtitle (text-xl text-muted-foreground max-w-3xl mx-auto):
  The curated marketplace for battle-tested implementation patterns,
  architectures, templates, and blueprints — built for developers & teams.

  CTA row:
  Primary button (large, indigo): Browse Patterns →
  Secondary button (outline, large): Sign Up Free

  Trust line (text-sm text-muted-foreground mt-8):
  Trusted by 1,200+ developers · 450+ patterns · Next.js · NestJS · DDD · and more

  Optional: Small horizontal row of tech icons/logos below trust line

### 3. Featured Patterns Section

- Title: "Featured Patterns" (h2, centered)
- Layout: Horizontal scrollable on mobile → 3–4 column responsive grid on desktop
- Each pattern: shadcn Card
    - Top: Small preview image/icon
    - Title: e.g. "Event Sourcing + CQRS in NestJS"
    - Description: 2-line summary
    - Badges row:
      • NestJS • PostgreSQL • TypeScript
      • Difficulty: Intermediate (with Tooltip: "Recommended experience level")
    - Footer: "View Pattern" button
- Mock 4–6 items (hardcoded array/object for now)

### 4. Categories Section

- Title: "Explore by Category" (h2, centered)
- Layout: Responsive grid (2 columns mobile → 3–4 desktop)
- Each card: Large, hover lift/scale effect
    - Icon (lucide-react: Layers, Code, Server, Shield, Zap, Database, etc.)
    - Title: e.g. Architecture Patterns, Frontend Patterns, Backend Patterns, Domain-Driven Design, Microservices, Security & Auth, Monorepo & Tooling
    - "Explore →" link or arrow icon

### 5. How It Works Section

- Title: "Accelerate Your Development" (h2, centered)
- Layout: 3–4 equal-width columns (stack vertically on mobile)
- Each column:
    - Large icon
    - Bold title (e.g. Discover, Preview, Adopt, Implement Faster)
    - 1–2 sentence description
      Examples:
      • Discover → Search curated real-world patterns
      • Preview → Detailed docs, code snippets, diagrams, pros/cons
      • Adopt → Download ZIP, copy code, or generate via CLI
      • Implement Faster → Skip boilerplate, avoid common pitfalls

### 6. Trust / Social Proof (Optional)

- Title: "What Developers Are Saying" (h2, centered)
- Layout: 2–4 quote cards or simple carousel
- Each quote:
  "Bob's Market saved our team weeks on the initial DDD setup."
  — Senior Dev @ TechCo   [small avatar] [company logo] ★★★★★

### 7. Final CTA Section

- Background: Subtle emerald/indigo accent gradient
- Content (centered):
  H2: Ready to build better software faster?
  Primary large button: Get Started — It's Free
  Small text below: No credit card required. Start browsing instantly.

### 8. Footer

- Multi-column layout:
    - About · Terms · Privacy · Contact
    - Social icons: GitHub · X · Discord (lucide-react icons)
    - Newsletter form:
        - Email input field
        - Subscribe button
        - Validation: zod → required + valid email
        - Tooltip on input: "Get updates on new patterns & releases"
        - Success: toast notification
- Bottom bar: © 2026 Bob's Market

## Additional Requirements

- SEO Metadata (in page.tsx or layout.tsx):
  title: "Bob's Market — Marketplace for Application Implementation Patterns"
  description: "Discover, preview and adopt proven application patterns, architectures, templates and blueprints for faster development."
  openGraph / twitter cards

- Responsive Breakpoints (Tailwind defaults):
    - Mobile: <640px → stack, 1-column grids
    - Tablet: 640–1024px → 2-column grids
    - Desktop: >1024px → 3–4 columns

- Dependencies to install (if not present):
  npx shadcn-ui@latest add button card navigation-menu input tooltip sonner sheet
  npm install next-themes lucide-react zod react-hook-form @hookform/resolvers

Use this document as the single source of truth for implementing the landing page.