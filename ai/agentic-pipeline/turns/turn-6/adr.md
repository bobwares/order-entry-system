# ADR - Turn 6: Build Customer Profile As A Runnable Shell Monorepo

- **Date**: 2026-03-09
- **Time**: 22:26:28Z
- **Agent**: AI Coding Agent (Unknown)
- **Status**: Accepted

## Context

The repository defined customer-profile requirements, a domain design document, an application pattern, and a stack-specific implementation pattern, but `apps/customer-profile` only contained placeholders. The turn needed to produce a runnable application quickly while still respecting the planned `web`, `api`, `shared`, `workers`, and `e2e` surfaces.

## Decision

- Use the local Next.js + NestJS starter as the workspace foundation for `apps/customer-profile`.
- Implement a verified first slice rather than full persistence or authentication infrastructure: typed shell routes, feature-aligned Nest modules, worker entrypoints, and smoke coverage.
- Keep the shared package source-only and use it directly for web/runtime contracts, while localizing API and worker-facing contract copies where NodeNext/Nest build behavior would otherwise distort runtime output paths.

## Consequences

- `apps/customer-profile` is now runnable and verified end to end.
- The web surface consumes shared runtime contracts and validation helpers without duplicating UI contract logic.
- The API and workers remain straightforward to build and run locally, at the cost of temporary contract duplication until a more formal shared-package export strategy is introduced.
