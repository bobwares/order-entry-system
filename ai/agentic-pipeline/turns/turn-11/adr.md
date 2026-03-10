# ADR - Turn 11: Use A Standalone Next.js App For The Landing Page

- **Date**: 2026-03-10T07:32:44Z
- **Time**: 07:32 UTC
- **Agent**: AI Coding Agent (GPT-5)
- **Status**: Accepted

---

## Context

The landing-page specification defines a single public marketing experience with no authenticated user flows, backend workflows, or cross-package domain model requirements. This repository's existing `apps/customer-profile` workspace follows a heavier `web/api/shared/workers` split, but the landing page request targeted `./apps/landing-page` directly and only required a public UI surface.

---

## Decision

Implement `apps/landing-page` as a standalone Next.js App Router project with local `app/`, `components/`, and `lib/` directories, plus lightweight reusable UI primitives inside the app itself.

---

## Rationale

1. **Matches the requested surface area**: The spec is a single marketing page, so a standalone app avoids scaffolding unused `api`, `shared`, and `workers` packages.
2. **Keeps delivery focused**: A self-contained Next.js app made it possible to implement the entire experience, newsletter validation flow, and production build verification in one turn.
3. **Preserves future flexibility**: If the landing page later needs account flows or shared packages, it can still be expanded into a broader workspace without blocking the current delivery.

---

## Alternatives Considered

### Option 1: Full multi-package workspace like `customer-profile`

- **Pros**: Matches the repository's existing application workspace pattern exactly.
- **Cons**: Adds unnecessary packages, configuration, and coordination overhead for a single public page.
- **Rejected because**: The UI spec did not require backend or worker surfaces, so the extra structure would have slowed delivery without adding value.

### Option 2: Implement the page inside `apps/customer-profile/web`

- **Pros**: Reuses an existing Next.js setup and dependencies.
- **Cons**: Couples unrelated marketplace marketing UI to the customer-profile application domain.
- **Rejected because**: The prompt explicitly targeted `./apps/landing-page`, and keeping the landing page isolated preserves clean app boundaries.

---

## Consequences

### Positive

- ✅ The landing page is isolated, simpler to run, and easier to evolve independently.
- ✅ The app aligns closely with the spec's expected `app/components/lib` structure.

### Negative

- ⚠️ Dependencies are duplicated instead of being shared from another workspace.
- ⚠️ If this app grows into a broader product surface, a later restructure may be needed.

### Mitigations

- Keep reusable primitives in local `components/ui` so future extraction is straightforward.
- Capture the standalone-app choice here so a future expansion can revisit it deliberately instead of by accident.
