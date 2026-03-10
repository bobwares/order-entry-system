# ADR - Turn 4: Capture Customer Profile As A Reusable Application Pattern

- **Date**: 2026-03-09
- **Time**: 21:38:48Z
- **Agent**: AI Coding Agent (Unknown)
- **Status**: Accepted

## Context

The repository already contains customer-profile requirements and a customer-profile domain design document. The next planning step is to turn those inputs into an application pattern that explains how the domain maps into app surfaces, internal modules, integration boundaries, and delivery sequencing.

## Decision

- Introduce `application-patterns/` as a top-level planning output directory.
- Create a reusable customer-profile application pattern based on the current requirements and domain design inputs.
- Define the pattern around a strong `Customer` aggregate with `web`, `api`, `shared`, and `workers` app surfaces.
- Keep orders outside the bounded context and treat order history as a read-model integration.

## Consequences

- The repository now has a bridge artifact between domain design and implementation scaffolding.
- Future module apps can follow the same patterning approach.
- The customer-profile app README now points at a more concrete implementation model instead of only the requirements.
