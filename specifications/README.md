# Order Entry System Specifications

This directory now separates backend-facing module specifications from frontend experience specifications while keeping both aligned to one order-entry system.

## System Overview

The order entry system is centered on `orders`, which orchestrates customer context, product selection, inventory validation, shipping decisions, payment controls, and cross-cutting non-functional standards.

## Directory Index

| Area | Purpose | Location |
|------|---------|----------|
| Backend module specs | Business and system behavior for backend/domain planning | [backend/](./backend/README.md) |
| Frontend specs | Route, screen, and experience planning for web surfaces | [web/](./web/README.md) |

## Backend Module Index

| Module | Responsibility | Key Dependencies | Requirements |
|--------|----------------|------------------|--------------|
| Customer Profile | Customer identity, sold-to/ship-to/bill-to relationships, status, contacts, credit and tax profile | Orders, Shipping, Payment | [requirements](./backend/customer-profile/requirements.md) |
| Products | Sellable catalog, SKU attributes, pricing inputs, commercial restrictions, search | Orders, Inventory | [requirements](./backend/products/requirements.md) |
| Inventory | Availability, allocation visibility, backorder policy, fulfillment constraints | Orders, Shipping | [requirements](./backend/inventory/requirements.md) |
| Orders | Drafting, validation, approvals, orchestration, audit trail, downstream submission | All business modules | [requirements](./backend/orders/requirements.md) |
| Shipping | Address validation, carrier/service selection, freight terms, shipment readiness, delivery commitments | Customer Profile, Inventory, Orders | [requirements](./backend/shipping/requirements.md) |
| Payment | Payment terms, credit controls, billing context, holds, authorization policy | Customer Profile, Orders | [requirements](./backend/payment/requirements.md) |
| Non-Functional Specs | Security, reliability, observability, performance, compliance, operability | All modules | [requirements](./backend/non-functional/requirements.md) |

## Frontend Spec Index

Frontend planning artifacts now live under `specifications/web/`. Each directory mirrors a business module that owns a user-facing experience and gives the frontend work a stable home before implementation starts.

| Frontend Area | Source Specification | Frontend Directory |
|---------------|----------------------|--------------------|
| Customer Profile | [customer-profile requirements](./backend/customer-profile/requirements.md) and [domain design](./backend/customer-profile/domain-design-document.md) | [web/customer-profile](./web/customer-profile/README.md) |
| Products | [products requirements](./backend/products/requirements.md) | [web/products](./web/products/README.md) |
| Inventory | [inventory requirements](./backend/inventory/requirements.md) | [web/inventory](./web/inventory/README.md) |
| Orders | [orders requirements](./backend/orders/requirements.md) | [web/orders](./web/orders/README.md) |
| Shipping | [shipping requirements](./backend/shipping/requirements.md) | [web/shipping](./web/shipping/README.md) |
| Payment | [payment requirements](./backend/payment/requirements.md) | [web/payment](./web/payment/README.md) |

Cross-cutting UX, accessibility, performance, and operational expectations remain centralized in [non-functional requirements](./backend/non-functional/requirements.md) rather than getting a separate frontend module folder.

The customer-profile frontend folder currently includes dedicated specs for [login](./web/customer-profile/login.md) and [registration](./web/customer-profile/registration.md).

## Cross-Module Workflow

1. Customer Profile establishes who is buying, where goods are going, and which commercial controls apply.
2. Products defines what can be sold and under which pricing and policy constraints.
3. Inventory confirms whether requested quantities can be fulfilled as ordered.
4. Orders coordinates the draft, validation, approval, submission, and resubmission lifecycle.
5. Shipping determines how the order can be delivered and what logistics commitments are valid.
6. Payment validates commercial terms, credit exposure, and billing-related release controls.
7. Non-Functional Specs define the baseline every module and app must satisfy in production.

## System Boundaries

- The order entry system is not the long-term system of record for ERP finance, warehouse execution, or transportation management.
- Upstream enterprise systems remain authoritative for selected master data and downstream fulfillment execution.
- The order entry system owns controlled capture, validation, workflow, and auditable submission of customer orders.

## Next Planning Step

Use the backend module specifications in `specifications/backend/` plus the mirrored frontend folders under `specifications/web/` to define app/module breakdowns under `apps/`, with `orders` acting as the orchestration core and the other modules exposed as bounded capabilities.
