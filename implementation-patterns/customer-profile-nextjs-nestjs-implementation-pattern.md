---
title: Customer Profile Next.js + NestJS Implementation Pattern
status: draft
created: 2026-03-09
updated: 2026-03-09
sources:
  - specifications/backend/customer-profile/requirements.md
  - specifications/backend/customer-profile/domain-design-document.md
  - application-patterns/customer-profile-application-pattern.md
foundation:
  repo: https://github.com/bobwares/starter-nextjs-nestjs-fullstack
  branch: main
---

# Customer Profile Next.js + NestJS Implementation Pattern

## Intent

Use `bobwares/starter-nextjs-nestjs-fullstack` as the code foundation for `apps/customer-profile`, while adapting its minimal Turbo monorepo into the `web`, `api`, `shared`, and `workers` surfaces already planned in this repository.

## Foundation Baseline

The foundation repository provides a minimal runnable monorepo with:

- Turbo-powered workspace scripts in `app/package.json`
- a Next.js web app in `app/web`
- a NestJS API in `app/api`
- Playwright smoke tests in `app/e2e`
- a shared TypeScript package in `app/packages/types`
- environment wiring for `web` on port `3000` and `api` on port `3001`

That starter is a good fit because it already establishes the frontend, backend, shared-package, and test-tooling boundaries needed for customer-profile delivery.

## Local Adoption Rule

Treat `apps/customer-profile/` as the equivalent of the starter repo's `app/` directory.

Do not nest the starter under `apps/customer-profile/app/`. Copy or reproduce the workspace root files directly inside `apps/customer-profile/` so the app itself becomes the runnable monorepo.

## Required Adaptations

| Starter Repo Shape | Local Target Shape | Reason |
|--------------------|-------------------|--------|
| `app/web` | `apps/customer-profile/web` | Matches the existing app surface convention |
| `app/api` | `apps/customer-profile/api` | Matches the existing app surface convention |
| `app/packages/types` | `apps/customer-profile/shared` | `shared` is the planned cross-surface contract package in this repo |
| `app/e2e` | `apps/customer-profile/e2e` | Keep Playwright as a support package for real app verification |
| no worker package | `apps/customer-profile/workers` | Customer-profile requires async jobs for privacy, notifications, and projections |

## Workspace Pattern

The implementation should establish this package-level shape inside `apps/customer-profile/`:

```text
apps/customer-profile/
  README.md
  package.json
  pnpm-workspace.yaml
  turbo.json
  tsconfig.base.json
  .env.example
  Makefile
  api/
  web/
  shared/
  workers/
  e2e/
```

Use the starter repo's workspace files as the baseline for:

- `package.json`
- `pnpm-workspace.yaml`
- `turbo.json`
- `tsconfig.base.json`
- `Makefile`
- `.env.example`

Then adapt package names, workspace globs, and scripts to the customer-profile domain.

## Workspace Configuration Decisions

### Root `package.json`

Keep the Turbo orchestration model from the starter:

- `dev`
- `build`
- `test`
- `test:cov`
- `test:e2e`
- `lint`
- `format`
- `typecheck`

Add `workers` to the workspace graph and keep `e2e` as a separate package.

### `pnpm-workspace.yaml`

Prefer this package list:

```yaml
packages:
  - "api"
  - "web"
  - "shared"
  - "workers"
  - "e2e"
```

This keeps the app self-contained and avoids introducing an unnecessary `packages/` directory only to mirror the starter exactly.

### Environment Model

Start from the starter's current variables:

```dotenv
PORT=3001
WEB_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Reserve room for customer-profile additions during implementation:

- persistence connection settings
- authentication secrets and MFA providers
- payment tokenization provider configuration
- notification and audit sinks
- order-history integration endpoints

## Package Mapping

### `web`

Use the starter's Next.js app-router structure as the base, then replace the hello-world page with customer-profile feature routes and shells.

Recommended internal layout:

```text
web/
  src/
    app/
      (public)/
      (account)/
      admin/
    features/
      auth/
      profile/
      addresses/
      payment-methods/
      preferences/
      order-history/
      admin/
    lib/
      api/
      auth/
      formatting/
```

Implementation rules:

- keep API calls behind `src/lib/api` adapters
- import contracts and schemas from `@customer-profile/shared`
- keep server-first route loading where possible
- separate customer self-service routes from admin routes

### `api`

Use the starter's NestJS bootstrap, configuration, and test wiring as the base. Replace the hello-world controllers with capability-aligned modules from the application pattern.

Recommended internal layout:

```text
api/
  src/
    main.ts
    app.module.ts
    modules/
      registration/
      authentication/
      profile/
      addresses/
      payment-methods/
      preferences/
      order-history/
      admin/
      privacy/
    infrastructure/
      persistence/
      messaging/
      payments/
      identity/
      audit/
```

Implementation rules:

- keep `ConfigModule` global as in the starter
- preserve CORS wiring between `web` and `api`
- introduce feature modules instead of a flat controller list
- treat order-history integration as query/read-model infrastructure, not aggregate ownership

### `shared`

Replace the starter's `packages/types` package with a richer shared workspace package.

Recommended responsibilities:

- DTOs and API contracts
- Zod or equivalent validation schemas
- shared identifiers and enums
- role and claim models
- domain event payload types
- data normalization helpers that must match on both web and api

Recommended package name:

`@customer-profile/shared`

Recommended internal layout:

```text
shared/
  package.json
  src/
    contracts/
    validation/
    auth/
    events/
    ids/
    index.ts
```

### `workers`

Add a dedicated workspace package that the starter does not include.

Recommended responsibilities:

- outbox dispatch
- privacy export and deletion jobs
- notification fan-out
- order-history projection refresh
- audit shipping and retry flows

Recommended internal layout:

```text
workers/
  src/
    jobs/
      notifications/
      privacy/
      order-history/
      outbox/
    infrastructure/
      queues/
      scheduling/
```

Implementation rules:

- depend on `@customer-profile/shared` for event payloads and contracts
- keep worker entrypoints separate from API bootstrap
- start with simple scheduled or queue-driven executors and evolve later

### `e2e`

Carry forward the Playwright package from the starter.

Recommended scope:

- health and login smoke tests
- registration happy path
- profile edit and address management journeys
- admin search smoke coverage
- privacy request flow smoke coverage once implemented

## Cross-Package Dependency Pattern

Use this dependency direction:

- `web` -> `shared`
- `api` -> `shared`
- `workers` -> `shared`
- `e2e` -> runtime only, no shared business ownership

Avoid:

- `web` importing from `api`
- `shared` importing from any runtime package
- `workers` depending on `web`

## Starter Code Replacement Plan

Replace these starter elements immediately during scaffolding:

- `hello` API controller and its tests
- hello-world home page copy and API helper
- `@base-node-fullstack/types` package name and exports

Keep these starter elements as-is initially:

- Turbo task model
- Next.js app-router baseline
- NestJS bootstrap and configuration pattern
- Playwright package structure
- Vitest and Jest wiring
- root env wiring for `web` <-> `api`

## Delivery Sequence

1. Recreate the starter workspace files directly in `apps/customer-profile/`.
2. Rename the shared package from `@base-node-fullstack/types` to `@customer-profile/shared`.
3. Scaffold `workers/` and add it to the Turbo and PNPM workspace configuration.
4. Scaffold `e2e/` from the starter Playwright package.
5. Replace hello-world code with health, configuration, and empty customer-profile feature shells.
6. Implement `registration`, `authentication`, `profile`, and `addresses` first.
7. Add `preferences`, `payment-methods`, and read-only `order-history`.
8. Add `admin`, `privacy`, outbox, and worker-driven integration flows.

## First Implementation Slice

The first implementation pass inside `apps/customer-profile/` should produce:

- a runnable Next.js web app
- a runnable NestJS API
- a compile-safe shared package
- a bootable worker package, even if jobs are placeholders
- a Playwright smoke test package
- a health endpoint and a customer-profile landing page that proves the packages are wired together

Do not begin with full domain complexity before the workspace is runnable end to end.

## Architecture Guardrails

- Keep customer-profile as one bounded context even if code is split across packages.
- Keep orders outside this app's source-of-truth model.
- Store only tokenized or masked payment details in application-owned models.
- Put integration policies in API and workers, not in shared contracts.
- Prefer additive modules over premature microservice extraction.

## Exit Criteria For This Pattern

This pattern is considered implemented when `apps/customer-profile/` has:

- workspace root files derived from the starter
- runnable `web`, `api`, `workers`, and `e2e` packages
- a renamed shared package in place of the starter types package
- end-to-end local startup via a single workspace command
- at least one passing smoke path proving web-to-api-to-shared integration
