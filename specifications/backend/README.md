# Order Entry System Backend Specifications

This directory holds the backend-oriented module specifications for the order entry system.

These documents define the business rules, orchestration behavior, integration boundaries, and cross-cutting backend concerns that drive API, worker, and domain design decisions.

## Backend Module Index

| Module | Responsibility | Requirements | Domain Design |
|--------|----------------|--------------|---------------|
| Customer Profile | Customer identity, sold-to/ship-to/bill-to relationships, status, contacts, credit and tax profile | [requirements](./customer-profile/requirements.md) | [domain design](./customer-profile/domain-design-document.md) |
| Products | Sellable catalog, SKU attributes, pricing inputs, commercial restrictions, search | [requirements](./products/requirements.md) | N/A |
| Inventory | Availability, allocation visibility, backorder policy, fulfillment constraints | [requirements](./inventory/requirements.md) | N/A |
| Orders | Drafting, validation, approvals, orchestration, audit trail, downstream submission | [requirements](./orders/requirements.md) | N/A |
| Shipping | Address validation, carrier/service selection, freight terms, shipment readiness, delivery commitments | [requirements](./shipping/requirements.md) | N/A |
| Payment | Payment terms, credit controls, billing context, holds, authorization policy | [requirements](./payment/requirements.md) | N/A |
| Non-Functional Specs | Security, reliability, observability, performance, compliance, operability | [requirements](./non-functional/requirements.md) | N/A |

## Notes

- Frontend planning artifacts live separately under `../web/`.
