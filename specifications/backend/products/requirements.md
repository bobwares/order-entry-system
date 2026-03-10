---
title: Products Module
status: draft
created: 2026-03-09
updated: 2026-03-09
---

# Requirements: Products

## Problem Statement

Users cannot enter accurate orders unless they can find valid sellable products, understand product constraints, and apply the right commercial attributes during line entry.

## Goals

- [ ] Provide a searchable sellable product catalog for order entry.
- [ ] Expose product attributes needed for ordering, pricing, compliance, and fulfillment.
- [ ] Prevent selection of discontinued, restricted, or otherwise invalid products.
- [ ] Support consistent line-item creation across products, units, and packaging rules.

## In Scope

- SKU and product search
- Product status such as active, discontinued, restricted, or replacement
- Units of measure, pack sizes, minimums, and increments
- Product descriptions, category, brand, and fulfillment-relevant attributes
- Sales restrictions by customer, channel, geography, or compliance rule
- Inputs required for pricing and tax determination

## Out Of Scope

- Product information management authoring
- Supplier procurement workflows
- Rich marketing content management
- Engineering bill-of-material maintenance

## User Stories

**As a** user building an order, **I want to** search and add valid products quickly, **so that** line items are correct before pricing and inventory checks occur.

**Acceptance Criteria:**

- Given a search by SKU, keyword, or category, when the user searches, then the system returns orderable products with enough context to choose correctly.
- Given a restricted or discontinued product, when the user attempts to add it, then the system blocks or warns according to policy.

## Functional Requirements

- The module must support product search by multiple identifiers and descriptive fields.
- The module must return the product attributes required by `orders`, `inventory`, `shipping`, and `payment`.
- The module must expose sales restrictions and substitution guidance where applicable.
- The module must validate quantity entry against unit-of-measure and pack-size rules.
- The module must support product-specific notes or warnings required at order-entry time.

## Data And Integration Requirements

- Integrate with the enterprise product catalog or ERP item master.
- Provide identifiers needed for downstream inventory, pricing, tax, and ERP submission.
- Preserve effective-dated product status and attributes where required for auditability.

## Dependencies

- Required by `orders` and `inventory`.
- Depends on product master, pricing sources, and compliance policies.

## Open Questions

- Will product substitutions be manual, suggested, or automatically policy-driven?
- Which product attributes are mandatory in the UI for line selection?
- Are kits, bundles, or configured products included in phase one?
