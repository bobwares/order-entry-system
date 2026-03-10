# ADR - Turn 3: Flatten Apps And Introduce A Per-App Surface Convention

- **Date**: 2026-03-09
- **Time**: 21:11:08Z
- **Agent**: AI Coding Agent (Unknown)
- **Status**: Accepted

## Context

The specifications were already flattened into top-level module documents, but the implementation side still used a nested `apps/order-entry-system/` layout. The requested direction is to update the apps structure for the first concrete app, `customer-profile`.

## Decision

- Replace the nested `apps/order-entry-system/` entry point with a top-level `apps/README.md`.
- Create `apps/customer-profile/` as the first app workspace.
- Standardize the per-app structure as `web`, `api`, `shared`, and `workers`.
- Use the current customer-profile specification as the source of truth for the initial app scope.

## Consequences

- App planning now mirrors the module-oriented specification layout.
- Future apps can be added without another top-level structural change.
- The `customer-profile` app now has a clear place for UI, service, shared contracts, and background processing concerns.
- The exact runtime tech stack is still intentionally undecided and can be chosen later without changing the directory model.
