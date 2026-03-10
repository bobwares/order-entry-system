# ADR - Turn 5: Establish A Generic Base Application Pattern

- **Date**: 2026-03-09
- **Time**: 21:48:33Z
- **Agent**: AI Coding Agent (Unknown)
- **Status**: Accepted

## Context

The repository already contained a domain-specific customer-profile application pattern. The next planning need is a reusable base pattern that preserves the same application shape while removing customer-profile-specific naming so other module apps can follow it.

## Decision

- Create `application-patterns/generic-application-pattern.md` as the reusable base application pattern.
- Generalize the customer-profile pattern into capability buckets such as `onboarding`, `access`, `core-record`, `child-records`, `instruments`, `preferences`, `related-history`, `admin`, and `lifecycle`.
- Keep the same high-level application shape across `web`, `api`, `shared`, and `workers`.
- Mark the customer-profile pattern as a specialization of the generic base pattern.

## Consequences

- Future domain apps can start from a reusable application pattern before a fully domain-specific pattern exists.
- The customer-profile pattern now has a clear lineage from a generic base.
- The application-pattern library is now layered: generic first, then domain-specific specializations.
