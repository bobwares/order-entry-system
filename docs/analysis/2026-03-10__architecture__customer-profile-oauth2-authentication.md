Title: Architecture Analysis — Customer Profile OAuth2 Authentication

- Generated: 2026-03-10
- Turn: N/A
- Branch: N/A

---

1. Classification
Primary: ARCHITECTURE

2. Executive Summary
- Current architecture summary: `apps/customer-profile` is a Next.js + NestJS workspace with an explicit authentication module, but authentication is still a placeholder and the web app currently calls the API directly from the browser without any session or token handling.
- Key boundaries and responsibilities: the web app should own browser-facing sign-in, callback, logout, and session state; the API should become an OAuth2/OIDC resource server that validates bearer tokens and enforces claims; the shared package should define auth claims, session user shape, and permission models.
- Primary coupling/risk areas: current customer CRUD routes are public, the homepage is effectively the app shell with no route protection, and the file-based store has no identity linkage model for an external provider subject.
- Recommended actions: implement OpenID Connect Authorization Code + PKCE with a dedicated identity provider, keep tokens out of browser JavaScript by using a Next.js session/BFF layer, and add JWT validation plus authorization guards in Nest before moving more business features behind protected routes.

3. Components
- Component: `web`
  - Responsibility: public login/registration routes, OIDC redirect/callback/logout, server-side session handling, protected route gating, API calls made with the current user context.
  - Interfaces: `/login`, `/register`, callback route, logout route, protected `(account)` and `admin` route groups, server-side API adapter.
  - Key files: `apps/customer-profile/web/src/app/page.tsx`, `apps/customer-profile/web/src/lib/api.ts`, `specifications/web/customer-profile/login.md`, `specifications/web/customer-profile/registration.md`
- Component: `api`
  - Responsibility: token validation, claims-to-role mapping, route authorization, profile provisioning hooks, authenticated `/me` and protected customer/admin resources.
  - Interfaces: JWT-protected REST endpoints, JWKS discovery, optional provisioning endpoint/webhook, auth diagnostics endpoint for local development.
  - Key files: `apps/customer-profile/api/src/app.module.ts`, `apps/customer-profile/api/src/modules/authentication/authentication.controller.ts`
- Component: `shared`
  - Responsibility: claim types, actor roles, permission vocabulary, authenticated user/session DTOs, validation helpers reused by web and api.
  - Interfaces: exported TypeScript contracts and guards.
  - Key files: `apps/customer-profile/shared/src/contracts/customer-profile.ts`, `apps/customer-profile/shared/src/auth/roles.ts`
- Component: identity provider
  - Responsibility: credential storage, MFA, lockout, password reset, OAuth2/OIDC authorization flow, token issuance, optional enterprise federation.
  - Interfaces: authorization endpoint, token endpoint, JWKS endpoint, userinfo endpoint, admin/provisioning APIs.
  - Key files: Not found

4. Data Flow
- Primary flows:
  - Login: browser requests `/login` in Next.js, Next redirects to the identity provider using Authorization Code + PKCE, callback exchanges the code server-side, Next stores an encrypted httpOnly session cookie, and authenticated routes use that session.
  - API access: Next server components, route handlers, or a BFF proxy attach the access token when calling Nest. Nest validates the JWT against the provider JWKS, maps claims to roles/permissions, and serves protected data.
  - Registration: `/register` collects customer data, creates or links the identity-provider account, persists local profile data, and either starts a session immediately or redirects into email verification depending on provider policy.
  - Provisioning: on first successful login or through an explicit registration flow, the API stores the provider `sub` and issuer as the durable identity link to the customer profile record.
- Shared data contracts:
  - Add `AuthenticatedUser`, `SessionUser`, `Permission`, `AccessTokenClaims`, `AuthProviderLink`, `LoginResult`, and `RegistrationResult` to `shared/src/contracts` and `shared/src/auth`.
- Storage:
  - Current storage is `data/customers.json`, which is sufficient only for a local demo. A durable implementation needs persistence for provider subject linkage, consent timestamps, and audit events.

5. Dependency Graph (textual)
- `web` depends on: identity provider OIDC endpoints, `shared` contracts, and `api` protected endpoints.
- `api` depends on: `shared` contracts, provider JWKS/issuer metadata, and local customer/profile persistence.
- `shared` depends on: no runtime systems; it remains the cross-surface contract package.
- `workers` depends on: authenticated domain events and audit records, but should not participate in end-user login flow.

6. Cross-cutting Concerns
- Authn/authz: use OIDC for authentication and OAuth2 access tokens for API authorization. Prefer roles plus fine-grained permissions/scopes rather than only coarse roles.
- Config: extend `.env.example` with provider issuer URL, client ID, client secret, redirect URI, post-logout redirect URI, session secret, JWKS audience, and expected issuer.
- Observability: log auth outcomes, token-validation failures, and provisioning mismatches without logging credentials or raw tokens.
- Resilience: cache JWKS keys, handle provider outages with explicit error states on `/login`, and treat user provisioning as idempotent.

7. Evidence
- `apps/customer-profile/api/src/modules/authentication/authentication.controller.ts:15-27` — authentication is a placeholder blueprint and explicitly says the module can move to a dedicated provider later.
- `apps/customer-profile/api/src/app.module.ts:27-45` — the application already has a separate `AuthenticationModule`, which is the right insertion point for resource-server concerns.
- `apps/customer-profile/web/src/lib/api.ts:22-128` — browser-side fetch helpers call the API directly and have no session or bearer-token support.
- `apps/customer-profile/web/src/app/page.tsx:13-22` — the current homepage renders the customer CRUD surface directly, so route protection is not yet in place.
- `apps/customer-profile/web/src/features/customers/customer-crud-app.tsx:128-156` — the primary customer UI loads data immediately on mount, which will need authentication-aware loading or server-side gating.
- `apps/customer-profile/shared/src/contracts/customer-profile.ts:13-180` — shared contracts model customer/profile data but not auth claims, sessions, provider subject links, or permissions.
- `specifications/web/customer-profile/login.md:24-108` — the login spec already expects `/login`, session creation, MFA handoff, role summary, and protected-route redirects.
- `specifications/web/customer-profile/registration.md:23-100` — the registration spec expects `/register`, optional immediate session creation, and security/audit handling.
- `implementation-patterns/customer-profile-nextjs-nestjs-implementation-pattern.md:113-129` — the environment model already reserves room for auth secrets and MFA provider configuration.
- `implementation-patterns/customer-profile-nextjs-nestjs-implementation-pattern.md:137-165` — the recommended `web` layout already includes `features/auth` and `lib/auth`.
- `implementation-patterns/customer-profile-nextjs-nestjs-implementation-pattern.md:171-201` — the recommended `api` layout already includes `modules/authentication` and `infrastructure/identity`.

Searches performed:
Glob patterns:
- `rg --files -uu | rg '(^|/)CLAUDE\.md$|(^|/)SKILL\.md$'`
- `find apps/customer-profile -maxdepth 3 \( -name package.json -o -name README.md -o -name '*.ts' -o -name '*.tsx' -o -name '*.js' -o -name '*.mjs' \)`

Grep queries:
- `rg -n "turn" ai/agentic-pipeline/turns_index.csv .claude -g '!**/node_modules/**'`

8. Risks and Tradeoffs
- Risk: implementing user login as raw OAuth2 without OIDC identity claims.
- Impact: weak identity semantics, brittle profile linkage, and ad hoc session handling.
- Mitigation: use standards-based OIDC on top of OAuth2 and treat `iss` + `sub` as the stable user identity key.
- Risk: keeping direct browser-to-API calls for authenticated endpoints.
- Impact: access tokens end up in browser JavaScript and every client fetch path must manage refresh/expiry.
- Mitigation: use Next.js as a BFF/session boundary and forward tokens server-side where possible.
- Risk: storing auth linkage only in the current JSON file model.
- Impact: limited auditability, race conditions during provisioning, and poor fit for multi-user concurrency.
- Mitigation: treat JSON storage as a local-dev stub and introduce a real persistence model before production auth rollout.
- Risk: relying only on roles.
- Impact: over-authorized support/admin users and weak separation between self-service and operational access.
- Mitigation: model permissions/scopes explicitly and enforce them through Nest guards.

9. Recommendations
- Near-term:
  - Standardize on OIDC Authorization Code + PKCE.
  - Keep the identity provider external to the customer domain model.
  - Add auth contracts to `shared`.
  - Add protected route boundaries in Next.
  - Add JWT validation and authorization guards in Nest.
- Medium-term:
  - Introduce customer-to-provider identity linkage and idempotent first-login provisioning.
  - Convert customer/profile API access to a BFF or server-component pattern.
  - Add MFA challenge UX, logout, session expiry handling, and audit events.
- Long-term:
  - Replace file storage with durable persistence.
  - Add provider federation for enterprise SSO if needed.
  - Add worker-driven audit shipping, consent history, and admin impersonation safeguards.
