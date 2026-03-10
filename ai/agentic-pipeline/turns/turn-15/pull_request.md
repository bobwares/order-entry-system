# Turn 15 Pull Request

## Turn Summary

- Moved the selected backend-oriented specification directories into `specifications/backend/`.
- Updated `specifications/README.md` to route readers through the new backend/frontend split.
- Fixed the active documentation links in frontend specs, planning docs, and repository guides so the new paths resolve correctly.

## Turn Duration

**Started**: 2026-03-10T16:45:30Z
**Finished**: 2026-03-10T16:52:58Z
**Elapsed**: 7m 28s

## Input Prompt

refactor. move customer-profile, inventory, non-functional, order, payments, shipping to directory specifications/backend. update ./specifications/README.md

## Implementation Pattern

**Name**: N/A
**Path**: N/A

---

## Tasks Executed

| Task | Agents / Tools Used |
|------|---------------------|
| Move the selected specification directories into `specifications/backend/` using the repo's existing module names | codex, Bash |
| Update `specifications/README.md` to index backend and frontend spec areas | codex, Edit |
| Patch live references in frontend spec docs, planning docs, and repository guides to the new backend paths | codex, Edit |

---

## Execution Trace

**Trace File**: `./ai/agentic-pipeline/turns/turn-15/execution_trace.json`

| Category | Values |
|----------|--------|
| Skills Executed | none |
| Agents Executed | codex |

---

## Files Added (under `./ai/`)

| File |
|------|
| `ai/agentic-pipeline/turns/turn-15/session_context.md` |
| `ai/agentic-pipeline/turns/turn-15/execution_trace.json` |
| `ai/agentic-pipeline/turns/turn-15/pull_request.md` |
| `ai/agentic-pipeline/turns/turn-15/adr.md` |
| `ai/agentic-pipeline/turns/turn-15/manifest.json` |

---

## Files Added (source)

| Task | Description | File |
|------|-------------|------|
| backend-spec-layout | Indexes the moved backend specifications under the new directory | `specifications/backend/README.md` |

---

## Files Modified (source)

| Task | Description | File |
|------|-------------|------|
| backend-spec-layout | Routes top-level specification readers to the backend and frontend trees | `specifications/README.md` |
| backend-spec-layout | Updates the repository-level planning guide and layout examples for `specifications/backend/` | `README.md` |
| backend-spec-layout | Updates frontend spec references to the moved backend modules | `specifications/web/README.md` |
| backend-spec-layout | Updates customer-profile frontend spec source references | `specifications/web/customer-profile/README.md`, `specifications/web/customer-profile/login.md`, `specifications/web/customer-profile/registration.md` |
| backend-spec-layout | Updates moved-module frontend spec references | `specifications/web/inventory/README.md`, `specifications/web/orders/README.md`, `specifications/web/payment/README.md`, `specifications/web/shipping/README.md` |
| backend-spec-layout | Updates customer-profile planning sources to the new backend path | `application-patterns/README.md`, `application-patterns/customer-profile-application-pattern.md`, `implementation-patterns/customer-profile-nextjs-nestjs-implementation-pattern.md` |
| backend-spec-layout | Updates the PRD's canonical specification links | `.claude/prds/order-entry-system.md` |

---

## Verification

- Confirmed the moved directories now exist under `specifications/backend/`
- Confirmed `specifications/README.md` indexes the new backend/frontend split
- Confirmed active documentation links now reference `specifications/backend/...` for the moved modules

## Compliance Checklist

- [x] Documentation and live references align with the moved directories
- [ ] Branch follows `<type>/<description>` naming (workspace is not a git repository)
- [ ] Commit message follows `AI Coding Agent Change:` format (workspace is not a git repository)
- [ ] Unit tests written for new or changed logic (documentation and structure-only turn)
- [x] No sensitive data introduced
- [x] ADR written for this turn
- [ ] Turn tagged as `turn/15` (workspace is not a git repository)

## Notes

- I used the existing repository module names `orders` and `payment` when moving directories, since those are the canonical names already used throughout the repo.
- `products` was left in place because it was not included in the requested move.
