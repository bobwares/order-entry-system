# ADR - Turn 1: Adopt A Specifications-First Workspace Layout

- **Date**: 2026-03-09
- **Time**: 20:42:56Z
- **Agent**: AI Coding Agent (Unknown)
- **Status**: Accepted

## Context

The workspace is being created to support corporate system delivery across multiple subprojects. The user explicitly requested a layout centered on `specifications` and `apps`, with the order entry system requirements document created first.

## Decision

- Use `specifications/` for visible business and product artifacts.
- Use `apps/` for implementation projects that will realize those specifications.
- Store the order entry system requirements document in `specifications/order-entry-system/requirements.md` as the business-facing draft.
- Mirror the same PRD in `.claude/prds/order-entry-system.md` so the PRD-oriented automation can operate on a stable path.
- Reserve `apps/order-entry-system/` for the eventual application split across web, API, worker, and shared modules.

## Consequences

- The workspace now supports a clean handoff from requirements to implementation.
- The initial structure is simple enough to extend to additional corporate systems without rethinking the repository layout.
- The mirrored PRD introduces a temporary synchronization cost until a single-source strategy is chosen.
- Git-specific governance fields remain placeholders until the workspace is initialized as a repository.
