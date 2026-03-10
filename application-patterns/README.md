# Application Patterns

This directory contains reusable application patterns derived from the requirements and domain design documents.

## Available Patterns

| Pattern | Source Requirements | Source Domain Design | Output Focus |
|---------|---------------------|----------------------|--------------|
| Generic Application | Derived from the customer-profile application pattern | Generalized from the customer-profile application shape | Reusable app surfaces, internal modules, event model, integrations, and delivery sequencing |
| Customer Profile | [requirements](../specifications/backend/customer-profile/requirements.md) | [domain design](../specifications/backend/customer-profile/domain-design-document.md) | App surfaces, module boundaries, use cases, integrations, and delivery sequence |

## Usage

Use these patterns when moving a specification into app design. A pattern should explain how the domain maps into `web`, `api`, `shared`, `workers`, and cross-context integration rules.

Start with the generic pattern when defining a new module app. Use a domain-specific pattern when the bounded context has already been refined.

For stack-specific scaffolding guidance, use the matching document under `../implementation-patterns/` when one exists.
