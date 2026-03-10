# Web Frontend Specifications

This directory holds module-aligned frontend planning artifacts for the order entry system.

Use a module folder in this tree when the frontend needs a durable place for artifacts such as:

- route maps
- screen inventories
- UI interaction flows
- client-side state notes
- view-specific API contract notes

Each folder mirrors a business module under `specifications/` so frontend planning stays aligned with the source requirements and domain boundaries.

This tree can contain either:

- module README files that index planned frontend work
- concrete experience specs such as login, registration, dashboards, or public landing pages

## Module Folders

| Module | Frontend Folder | Source Specification |
|--------|-----------------|----------------------|
| Customer Profile | [customer-profile](./customer-profile/README.md) | [../backend/customer-profile/requirements.md](../backend/customer-profile/requirements.md) |
| Products | [products](./products/README.md) | [../backend/products/requirements.md](../backend/products/requirements.md) |
| Inventory | [inventory](./inventory/README.md) | [../backend/inventory/requirements.md](../backend/inventory/requirements.md) |
| Orders | [orders](./orders/README.md) | [../backend/orders/requirements.md](../backend/orders/requirements.md) |
| Shipping | [shipping](./shipping/README.md) | [../backend/shipping/requirements.md](../backend/shipping/requirements.md) |
| Payment | [payment](./payment/README.md) | [../backend/payment/requirements.md](../backend/payment/requirements.md) |

Cross-cutting concerns remain in `../backend/non-functional/requirements.md`.

## Current Experience Specs

| Area | Spec |
|------|------|
| Customer Profile | [login](./customer-profile/login.md) |
| Customer Profile | [registration](./customer-profile/registration.md) |
| Landing Page | [ui-spec](./landing-page/ui-spec.md) |
