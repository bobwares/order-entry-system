# Customer Profile

Customer Profile is a standalone Next.js + NestJS monorepo that implements the customer-management bounded context for the order-entry system.

The current implementation is a working CRUD app for customer profiles backed by a file-based API store.

## Surfaces

- `web`: customer-facing and admin-facing UI
- `api`: NestJS application modules and HTTP endpoints
- `shared`: shared contracts, identifiers, auth roles, and validation helpers
- `workers`: background job entrypoints for privacy, notifications, audit, and projection refresh
- `e2e`: Playwright smoke coverage

## Key Capabilities

- create, list, search, update, and delete customer profiles
- persisted customer records in `api/data/customers.json`
- NestJS CRUD endpoints under `/customers`
- Next.js customer management UI backed by the API
- retained health, worker, and shared-package scaffolding for later expansion

## Quick Start

```bash
cd apps/customer-profile
pnpm install
cp .env.example .env
pnpm dev
```

## Verification

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```
