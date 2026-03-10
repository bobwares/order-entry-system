# Order Entry System Apps

This directory contains the implementation workspaces that realize the order entry specifications.

## App Index

| App | Purpose | Specification |
|-----|---------|---------------|
| Customer Profile | Customer identity, profile data, addresses, payment preferences, and order-history-facing experiences | [customer-profile](../specifications/customer-profile/requirements.md) |

## Structure Convention

Each app follows this shape:

```text
apps/<app>/
  README.md
  web/
    README.md
  api/
    README.md
  shared/
    README.md
  workers/
    README.md
```

An app may also add implementation-support packages such as `e2e/` and local workspace files when a stack-specific implementation pattern requires them.

## Current Direction

The first app is `customer-profile`. Future apps can follow the same pattern as more modules move from specification into implementation planning.

## Build Sequence

1. Finalize the relevant module requirements under `specifications/`.
2. Define the app surfaces needed for that module.
3. Create an application pattern and, when needed, a stack-specific implementation pattern.
4. Choose the tech stack and scaffold runnable code inside the subprojects.
5. Add integration and deployment concerns after the module boundaries are stable.
