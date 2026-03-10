---
title: Customer Profile Application Pattern
status: draft
created: 2026-03-09
updated: 2026-03-09
sources:
  - specifications/backend/customer-profile/requirements.md
  - specifications/backend/customer-profile/domain-design-document.md
---

# Customer Profile Application Pattern

## Intent

Use this pattern when implementing the customer-profile capability as an application that owns customer identity, self-service profile management, address management, payment-method preferences, profile-level preferences, privacy workflows, and order-history visibility without taking ownership of orders themselves.

This pattern is a specialization of [Generic Application Pattern](./generic-application-pattern.md).

## Pattern Summary

| Area | Pattern Choice |
|------|----------------|
| Bounded Context | Customer Management / Customer Profile |
| Aggregate Root | `Customer` |
| Child Entities | `Address` |
| Key Value Objects | `FullName`, `EmailAddress`, `PhoneNumber`, `PasswordHash`, `PreferredLanguage`, `PreferredCurrency`, `MarketingPreferences`, `NotificationPreferences`, `PaymentMethodSnapshot` |
| Supporting Services | `CustomerRegistrationService`, `AuthenticationService`, `ProfilePrivacyService` |
| Integration Style | Transactional domain writes plus read models and event-driven integration |
| App Surfaces | `web`, `api`, `shared`, `workers` |
| Order Integration | Read-only projection and reference by `CustomerId`; orders remain a separate bounded context |

## Core Design Rules

- All profile state changes flow through the `Customer` aggregate root.
- Orders are not stored or modified in this app; only order-history read models are exposed here.
- Stored payment data should be tokenized or represented as masked snapshots; raw card data should not be persisted in application-owned storage.
- Admin search and reporting concerns live in the application/query layer, not in the aggregate itself.
- Cross-context synchronization should use domain events and outbox-backed delivery rather than direct transactional coupling.

## Surface Model

### `web`

Owns user-facing and admin-facing interactions:

- registration
- sign-in and MFA challenge flows
- profile overview and profile edit
- address book management
- payment-method preference management
- communication and notification preferences
- order-history views
- admin profile search and review
- deactivation and deletion request flows

### `api`

Owns commands, queries, orchestration, and policy enforcement:

- registration and account activation
- authentication/session orchestration
- profile read and update endpoints
- address management endpoints
- payment-method add/remove/list endpoints
- preferences update endpoints
- order-history query endpoints
- admin search and lifecycle management endpoints
- privacy request submission and status endpoints

### `shared`

Owns cross-surface contracts:

- identifiers and DTOs
- validation schemas
- role and claim models
- domain event envelopes
- API error contracts
- shared field-level formatting and normalization rules

### `workers`

Owns asynchronous flows:

- welcome and profile-change notifications
- order-history projection refresh
- privacy export or deletion jobs
- audit-log shipping
- outbox event dispatch
- retry handling for downstream integration failures

## Internal Application Modules

Within `api`, prefer modules aligned to business capabilities rather than technical layers alone:

| Module | Responsibilities |
|--------|------------------|
| `registration` | New-customer signup, uniqueness checks, activation |
| `authentication` | Login, MFA orchestration, password change, lockout policy |
| `profile` | Personal details, profile retrieval, deactivation |
| `addresses` | Address CRUD, default shipping/billing rules |
| `payment-methods` | Payment token references, masking, lifecycle rules |
| `preferences` | Marketing and notification preferences |
| `order-history` | Read-only order-history projection queries |
| `admin` | Admin search, profile review, controlled admin actions |
| `privacy` | Export and deletion request workflows |

## Use-Case Map

| Use Case | Type | Primary Owner | Notes |
|----------|------|---------------|-------|
| Register customer | Command | `registration` + `CustomerRegistrationService` | Enforces uniqueness and password policy |
| Authenticate customer | Command | `authentication` + `AuthenticationService` | May delegate to external identity provider |
| View profile | Query | `profile` | Reads aggregate-backed read model |
| Update profile | Command | `profile` | Raises `CustomerProfileUpdated` |
| Manage addresses | Command | `addresses` | Enforces single default shipping and billing address |
| Manage payment methods | Command | `payment-methods` | Stores masked/tokenized instruments only |
| Update preferences | Command | `preferences` | Raises `PreferencesChanged` |
| View order history | Query | `order-history` | Reads from projection sourced outside the aggregate |
| Admin search | Query | `admin` | Query-side capability with stronger authorization |
| Deactivate profile | Command | `profile` | Requires deactivation reason |
| Request deletion | Command | `privacy` | Raises `ProfileDeletionRequested` and starts async workflow |

## Domain Model Mapping

### Aggregate

`Customer` should own:

- personal details
- contact details
- status and lifecycle
- addresses
- preferences
- references to stored payment methods or masked payment snapshots

### Optional Supporting Aggregates

Split only when scale or security justifies it:

- `AuthenticationIdentity` for credentials, MFA, and lockout state
- `ConsentRecord` for heavy compliance tracking or versioned consent history

### Domain Events

The application pattern assumes these events exist and are publishable:

- `CustomerRegistered`
- `CustomerProfileUpdated`
- `AddressAdded`
- `AddressUpdated`
- `AddressRemoved`
- `DefaultAddressChanged`
- `PaymentMethodAdded`
- `PaymentMethodRemoved`
- `PreferencesChanged`
- `CustomerDeactivated`
- `ProfileDeletionRequested`
- `PasswordChanged`

## Integration Pattern

### Order Context

- Exchange only `CustomerId` and approved read-model fields.
- Provide a `CustomerSummary` read model for order autofill and profile display.
- Keep order history in this app as a projection or anti-corruption read model, never as the source of truth.

### Identity And Authentication

- Prefer an external identity provider or a dedicated authentication component when MFA, lockout, or credential policy becomes operationally heavy.
- If authentication starts inside this app, isolate it behind the `authentication` module so it can later be extracted without changing calling code.

### Payment Providers

- Store provider tokens, masked descriptors, and expiry metadata rather than raw primary account numbers.
- Treat payment-provider interaction as infrastructure behind the `payment-methods` module.

### Notifications And Marketing

- Publish domain events and let downstream contexts decide how to react.
- Keep marketing-consent decisions in the domain model, but channel delivery outside the aggregate.

## Data And Persistence Pattern

- One transactional store for `Customer` aggregate state.
- Separate read models for `CustomerSummary`, `CustomerAdminSearch`, and `CustomerOrderHistory`.
- Outbox table or equivalent for reliable domain-event publication.
- Search index or optimized query store for admin search if profile volume or query complexity grows.

## Non-Functional Alignment

The pattern should satisfy the current customer-profile requirements baseline:

- profile loads and updates within 2 seconds in the common case
- support for 1,000 concurrent users and at least 100,000 profiles
- encryption in transit and at rest
- full auditability for create, read, update, delete, and admin actions
- WCAG 2.1-compliant core flows
- 99.9% uptime target with recoverable background processing
- privacy export and deletion workflows

## Recommended Directory Layout

```text
apps/customer-profile/
  README.md
  web/
    README.md
    features/
      auth/
      profile/
      addresses/
      payment-methods/
      preferences/
      order-history/
      admin/
  api/
    README.md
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
  shared/
    README.md
    contracts/
    events/
    validation/
    auth/
  workers/
    README.md
    jobs/
      notifications/
      order-history-sync/
      privacy-requests/
      event-dispatch/
```

## Delivery Sequence

1. Implement the `Customer` aggregate, value objects, and repository contract.
2. Deliver `registration`, `authentication`, `profile`, and `addresses` first.
3. Add `preferences` and `payment-methods` once the security model is fixed.
4. Add `order-history` as a read-model integration after order-domain contracts are stable.
5. Add `admin` and `privacy` workflows before production hardening.
6. Introduce outbox, observability, and background-worker automation before scaling up integrations.

## Decision Triggers For Extraction

Consider splitting authentication or consent into their own service only when one of these becomes true:

- credential and MFA rules change independently of profile rules
- security controls require a different operational boundary
- read/write scale on identity workflows diverges materially from profile management
- compliance creates heavy audit or consent-versioning requirements

## Pattern Outcome

This pattern keeps the customer-profile app centered on one strong domain aggregate, uses application-layer modules for use-case orchestration, keeps orders outside the boundary, and provides a path from a modular monolith toward service extraction only when the domain actually demands it.
