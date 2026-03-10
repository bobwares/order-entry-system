---
title: Shipping Module
status: draft
created: 2026-03-09
updated: 2026-03-09
---

# Requirements: Shipping

## Problem Statement

Order entry must capture valid delivery commitments, shipping instructions, and freight terms or the business will create downstream fulfillment errors and customer service exceptions.

## Goals

- [ ] Capture shipment-relevant information accurately during order entry.
- [ ] Validate whether requested shipping options are compatible with customer, product, and inventory constraints.
- [ ] Surface freight and delivery-rule exceptions before the order is submitted.
- [ ] Support clear shipping commitments for downstream execution systems.

## In Scope

- Ship-to validation and delivery destination context
- Requested ship date, delivery date, and service-level inputs
- Freight terms, shipping instructions, and delivery constraints
- Carrier or mode selection rules when applicable
- Split-ship and partial-ship policy visibility
- Shipping-related exception messaging

## Out Of Scope

- Transportation management optimization
- Route planning
- Warehouse loading execution
- Customer parcel tracking portal

## User Stories

**As a** user entering an order, **I want to** choose valid shipping details, **so that** the order can be fulfilled as promised.

**Acceptance Criteria:**

- Given a selected customer and ship-to, when the user enters requested shipping details, then the system validates the address and applicable freight rules.
- Given inventory or policy constraints, when the requested delivery commitment is not feasible, then the system surfaces alternatives or blocks submission according to policy.

## Functional Requirements

- The module must validate ship-to data and delivery-related rules before submission.
- The module must support shipping instructions and service attributes required by downstream fulfillment systems.
- The module must expose whether split shipments, expedited service, or special handling are allowed.
- The module must integrate freight-impacting inputs into the order validation flow.
- The module must preserve shipping decisions and exceptions in the audit history.

## Data And Integration Requirements

- Integrate with address validation, ERP shipping configuration, and optionally carrier or TMS reference services.
- Return shipping attributes needed for downstream ERP, OMS, WMS, or TMS processing.
- Respect customer-specific delivery restrictions and fulfillment network capabilities.

## Dependencies

- Depends on `customer-profile`, `inventory`, and `orders`.
- Supplies fulfillment commitments and shipping context to downstream systems.

## Open Questions

- Is carrier selection manual, rules-based, or delegated entirely downstream?
- How are freight estimates or freight terms represented in phase one?
- Which shipping commitments may users override, and who can approve them?
