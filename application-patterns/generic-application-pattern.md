---
title: Generic Application Pattern
status: draft
created: 2026-03-09
updated: 2026-03-09
sources:
  - application-patterns/customer-profile-application-pattern.md
---

# Generic Application Pattern

## Intent

Use this pattern when implementing an application that owns a primary business record, supports both self-service and administrative workflows around that record, manages subordinate records and preferences, exposes read-only views of related activity from adjacent contexts, and coordinates asynchronous lifecycle operations without absorbing every neighboring bounded context.

## When To Use This Pattern

This pattern fits domains where the application must provide most or all of these capabilities:

- onboarding or registration
- authentication or access-control orchestration
- core-record viewing and editing
- child-record management such as addresses, contacts, attachments, or settings
- external instrument or tokenized-reference management
- preferences, consent, or notification settings
- read-only related-history views from another bounded context
- administrative search and operational actions
- lifecycle workflows such as deactivation, export, deletion, or archival

## Pattern Summary

| Area | Pattern Choice |
|------|----------------|
| Bounded Context | `<PrimaryCapabilityContext>` |
| Aggregate Root | `<PrimaryEntity>` |
| Child Entities | `<ChildEntity>` as needed |
| Key Value Objects | identity, contact, preference, lifecycle, and instrument value objects |
| Supporting Services | `<RegistrationService>`, `<AccessService>`, `<LifecycleService>` |
| Integration Style | transactional domain writes plus read models and event-driven integration |
| App Surfaces | `web`, `api`, `shared`, `workers` |
| External Context Integration | reference by stable identifier plus read-only projections |

## Core Design Rules

- All authoritative state changes flow through the primary aggregate root.
- The application owns its core business record but should not absorb adjacent bounded contexts that only need to be referenced or displayed.
- Sensitive instruments should be tokenized or masked; raw secrets or regulated data should not be stored in application-owned state unless explicitly justified.
- Administrative search, reporting, and operational queues belong in the query/application layer, not inside the aggregate.
- Cross-context synchronization should use events and reliable delivery patterns such as an outbox rather than direct transactional coupling.
- Read models should be optimized for screens and operational queries, not forced to match aggregate persistence shape.

## Generic Capability Map

Map domain-specific capability names onto these reusable buckets:

| Generic Capability | Typical Responsibility |
|--------------------|------------------------|
| `onboarding` | Create or activate the primary record |
| `access` | Authentication, authorization claims, credential lifecycle, lockout, MFA orchestration |
| `core-record` | View and update the main profile or business record |
| `child-records` | Manage subordinate entities with aggregate invariants |
| `instruments` | Manage tokenized or masked external instruments or references |
| `preferences` | Manage user-configurable settings, preferences, or consent |
| `related-history` | Read-only projections from adjacent domains |
| `admin` | Search, review, support, moderation, or administrative actions |
| `lifecycle` | Deactivation, export, deletion, archival, and long-running state transitions |

## Surface Model

### `web`

Owns user-facing and admin-facing interactions:

- onboarding and activation flows
- sign-in or access challenge flows when applicable
- core-record overview and editing
- child-record management
- instrument management
- preference and notification settings
- related-history views
- admin search and support flows
- lifecycle request flows

### `api`

Owns commands, queries, orchestration, and policy enforcement:

- onboarding and activation endpoints
- access or session orchestration endpoints
- core-record read and update endpoints
- child-record CRUD endpoints
- instrument add/remove/list endpoints
- preferences update endpoints
- related-history query endpoints
- admin query and action endpoints
- lifecycle request and status endpoints

### `shared`

Owns cross-surface contracts:

- identifiers and DTOs
- validation schemas
- role and claim models
- event envelopes
- shared formatting and normalization rules
- API error contracts

### `workers`

Owns asynchronous flows:

- notification dispatch
- related-history projection refresh
- export, deletion, archival, or retention jobs
- audit-log shipping
- event dispatch and retry handling

## Internal Application Modules

Within `api`, prefer modules aligned to business capabilities rather than technical layers alone:

| Module | Responsibilities |
|--------|------------------|
| `onboarding` | New-record creation, uniqueness rules, activation |
| `access` | Login, challenge flows, credential change, lockout, session orchestration |
| `core-record` | Primary entity retrieval, update, and primary lifecycle actions |
| `child-records` | Child entity CRUD and default/priority rules |
| `instruments` | External token references, masking, lifecycle rules |
| `preferences` | Preference, consent, and notification settings |
| `related-history` | Read-only projections from adjacent contexts |
| `admin` | Search, review, and controlled administrative actions |
| `lifecycle` | Export, deletion, archival, and long-running state transitions |

## Use-Case Archetypes

| Use Case | Type | Primary Owner | Notes |
|----------|------|---------------|-------|
| Create primary record | Command | `onboarding` + domain service | Enforces identity and uniqueness rules |
| Authenticate or establish access | Command | `access` + access service | May delegate to external identity provider |
| View primary record | Query | `core-record` | Prefer an optimized read model |
| Update primary record | Command | `core-record` | Raises `<PrimaryEntity>Updated` |
| Manage child records | Command | `child-records` | Enforces aggregate invariants |
| Manage external instruments | Command | `instruments` | Stores tokens or masked references only |
| Update preferences or consent | Command | `preferences` | Raises `PreferencesChanged`-style events |
| View related external history | Query | `related-history` | Projection sourced outside the aggregate |
| Search and support as admin | Query/Command | `admin` | Stronger authorization and audit requirements |
| Start lifecycle request | Command | `lifecycle` | Often long-running and worker-backed |

## Domain Model Mapping

### Aggregate

`<PrimaryEntity>` should own:

- core identity and descriptive state
- contact or routing state
- lifecycle status
- child entities
- preferences or configuration flags
- references to external instruments or masked snapshots

### Optional Supporting Aggregates

Split only when scale, security, or compliance justifies it:

- `<AccessIdentity>` for credentials, MFA, lockout, or session policy
- `<ConsentRecord>` for explicit consent history or legal attestations
- `<InstrumentRecord>` when external instrument lifecycle becomes independently complex

### Domain Events

The application pattern assumes some version of these events exists:

- `<PrimaryEntity>Registered` or `<PrimaryEntity>Created`
- `<PrimaryEntity>Updated`
- `<ChildEntity>Added`
- `<ChildEntity>Updated`
- `<ChildEntity>Removed`
- `<DefaultChildEntity>Changed`
- `<Instrument>Added`
- `<Instrument>Removed`
- `PreferencesChanged`
- `<PrimaryEntity>Deactivated`
- `<LifecycleRequest>Requested`
- `<Credential>Changed`

## Integration Pattern

### Adjacent Business Contexts

- Exchange only stable identifiers and approved read-model fields.
- Provide a compact summary read model for adjacent contexts that need autofill or reference data.
- Keep externally owned history in this app as a projection or anti-corruption read model, never as the source of truth.

### Identity And Access

- Prefer an external identity provider or dedicated access component when access rules become operationally heavy or shared across many apps.
- If access starts inside this app, isolate it behind the `access` module so it can later be extracted without breaking callers.

### External Instruments Or Providers

- Store provider tokens, masked descriptors, and non-sensitive metadata instead of raw regulated values.
- Treat provider integrations as infrastructure behind the `instruments` module.

### Notifications And Policy Consumers

- Publish domain events and let downstream contexts subscribe according to their own needs.
- Keep policy decisions in the domain model, but keep delivery channels outside the aggregate.

## Data And Persistence Pattern

- One transactional store for aggregate state.
- Separate read models for summary, admin search, and related-history use cases.
- Outbox table or equivalent for reliable event publication.
- Search index or specialized query store when search/read complexity outgrows the main transactional store.

## Non-Functional Baseline

This pattern assumes a production-ready baseline similar to the customer-profile shape:

- common reads and writes complete within a low-latency interactive threshold
- concurrent-user load is handled without coupling read performance to aggregate writes
- encryption in transit and at rest
- full auditability for create, read, update, delete, and administrative actions
- accessible core user flows
- high-availability target with recoverable background processing
- lifecycle workflows for export, deletion, archival, or equivalent regulatory requirements

## Recommended Directory Layout

```text
apps/<capability>/
  README.md
  web/
    README.md
    features/
      onboarding/
      access/
      core-record/
      child-records/
      instruments/
      preferences/
      related-history/
      admin/
  api/
    README.md
    modules/
      onboarding/
      access/
      core-record/
      child-records/
      instruments/
      preferences/
      related-history/
      admin/
      lifecycle/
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
      history-sync/
      lifecycle-requests/
      event-dispatch/
```

## Delivery Sequence

1. Implement the primary aggregate, key value objects, and repository contracts.
2. Deliver `onboarding`, `access`, `core-record`, and `child-records` first.
3. Add `preferences` and `instruments` once the security and compliance model is fixed.
4. Add `related-history` after adjacent-context contracts are stable.
5. Add `admin` and `lifecycle` workflows before production hardening.
6. Introduce outbox, observability, worker automation, and specialized query models before scale-out or multi-context expansion.

## Decision Triggers For Extraction

Consider splitting access, consent, or instrument handling into separate services only when one of these becomes true:

- access rules change independently of the core-record rules
- security controls require a separate operational boundary
- read/write scale diverges materially between subdomains
- compliance creates heavy audit, consent-versioning, or retention complexity
- external-provider orchestration becomes more complex than the primary domain itself

## How To Specialize This Pattern

To derive a domain-specific pattern:

1. Replace `<PrimaryCapabilityContext>` and `<PrimaryEntity>` with the bounded context and aggregate names.
2. Rename the generic capability modules to the domain language used by stakeholders.
3. Define the exact child entities, value objects, and invariants.
4. Specify which related-history views are projections versus owned data.
5. Document domain-specific events, integrations, and non-functional budgets.

## Pattern Outcome

This pattern provides a reusable shape for domain applications that center on one primary aggregate, separate write consistency from read optimization, expose consistent `web`/`api`/`shared`/`workers` surfaces, and delay service extraction until domain complexity actually justifies it.
