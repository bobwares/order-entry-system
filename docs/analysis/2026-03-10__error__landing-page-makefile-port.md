Title: Error Analysis — landing-page make target port forwarding

Generated: 2026-03-10
Turn: 13
Branch: N/A

---

1. Classification
Primary: ERROR/STACKTRACE
Secondary: CLI command wiring

2. Executive Summary
- What is failing: `make dev` and `make start` fail before Next.js starts.
- Where it fails (component/file): `apps/landing-page/Makefile`
- Why it fails (most likely cause): The Makefile forwarded `-- --port 3005` through `pnpm` package scripts, which produced `next dev -- --port 3005` and `next start -- --port 3005`.
- Immediate next actions (top 1–3): Call Next directly with `pnpm exec next ... --port 3005`; verify `make dev`; make `start` depend on `build`.

3. Error Signature
- Error code / status: exit code 1
- Canonical message: `Invalid project directory provided, no such directory: .../--port`
- Exception type: CLI argument parsing failure
- Stack trace present: false
- Affected surface area (endpoint/job/cli): local Makefile developer workflow

4. Reproduction (if applicable)
- Preconditions: `apps/landing-page` dependencies installed
- Steps: Run `make dev` or `make start` from `apps/landing-page`
- Expected: Next.js binds to port `3005`
- Actual: Next interprets the forwarded `--port` argument incorrectly and exits

5. Failure Point and Call Chain
- Top failing frame: `next dev -- --port 3005`
- First application-owned frame: `apps/landing-page/Makefile`
- Call path (short): `make` -> `pnpm dev/start -- --port 3005` -> `next dev/start -- --port 3005`

6. Evidence
Files and references:
- `apps/landing-page/Makefile` — original `pnpm dev -- --port $(PORT)` and `pnpm start -- --port $(PORT)` wiring
- User shell output in turn 13 prompt — shows Next treating `--port` as an invalid directory argument

Searches performed:
Glob patterns:
- `apps/landing-page/*`

Grep queries:
- `Invalid project directory provided`
- `-- --port`

7. Likely Root Cause
- Direct cause: Incorrect CLI forwarding through `pnpm` package scripts
- Contributing factors: Dry-run verification (`make -n`) only showed the shell command, not Next's parsing behavior
- Why it was not caught earlier (tests/validation/monitoring): The previous turn verified build/typecheck, not the live make targets

8. Fix Options (conceptual, no patch here)
Option A (minimal):
- Change summary: Use `pnpm exec next dev --port $(PORT)` and `pnpm exec next start --port $(PORT)`
- Risk: Low

Option B (robust):
- Change summary: Same as Option A plus make `start` depend on `build`
- Risk: Low

9. Validation Plan
- Tests to add/update: Not found
- Observability checks: Confirm `http://localhost:3005` is announced by Next.js
- Rollout notes: Run `make dev` for local work; `make start` now performs a production build first

10. Open Questions / Missing Info
- Not found
