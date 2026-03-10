# Order Entry System Workspace

This repository is a staged enterprise-application workspace. The goal is to move from business definition to runnable software through a repeatable flow:

`requirements -> domain design -> application patterns -> implementation patterns -> implementation`

The current repository already contains examples of each planning artifact for the `customer-profile` module, plus an in-progress implementation scaffold under `apps/customer-profile/`.

## Enterprise Application Development Flow

| Phase                   | Purpose                                                                                                                                     | Main Output                                              | Repository Location                                 |
|-------------------------|---------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------|-----------------------------------------------------|
| System framing          | Define the overall enterprise problem, scope, and top-level module breakdown                                                                | PRD and module index                                     | `.claude/prds/`, `specifications/README.md`         |
| Requirements            | Capture module-specific business behavior, constraints, dependencies, and success criteria                                                  | `requirements.md` per module                             | `specifications/backend/`                           |
| Domain design           | Model the bounded context using DDD concepts such as aggregates, entities, value objects, events, repositories, and domain services         | `domain-design-document.md`                              | `specifications/backend/<module>/`                  |
| Application patterns    | Translate requirements plus domain design into an application shape across `web`, `api`, `shared`, and `workers`                            | Generic and module-specific application patterns         | `application-patterns/`                             |
| Implementation patterns | Choose a concrete stack and map the application pattern onto a starter, workspace layout, package structure, scripts, and environment model | Stack-specific implementation pattern                    | `implementation-patterns/`                          |
| Implementation phase    | Create the runnable application, wire packages together, implement use cases, and add tests and operations support                          | Source code, workspace config, tests, and runtime assets | `apps/<module>/`                                    |

## What Each Phase Produces

### 1. Requirements

Requirements documents define what the business needs before technical design starts.

Typical contents:

- business goals and scope
- user roles and actors
- workflows and use cases
- validation rules and policies
- integration expectations with adjacent enterprise systems
- non-functional constraints such as security, performance, auditability, and compliance

In this repository, the order entry system is decomposed into these requirement modules:

- `customer-profile`
- `products`
- `inventory`
- `orders`
- `shipping`
- `payment`
- `non-functional`

Backend module specifications now live under `specifications/backend/<module>/` for the moved modules, while frontend-specific planning can be staged under `specifications/web/<module>/` when a module needs route maps, screen inventories, UI flows, or client-side data-shape notes before implementation. The current customer-profile frontend planning now includes dedicated login and registration specs.

Start here when creating or expanding an enterprise capability.

### 2. Domain Design Documents

After requirements are stable enough, the next step is to model the bounded context explicitly.

A DDD document should define:

- bounded context name and purpose
- ubiquitous language
- aggregate roots and child entities
- value objects
- invariants and domain behaviors
- domain events
- repositories
- domain services
- boundaries with neighboring contexts

This repository currently includes a domain design document for `customer-profile`, which then drives the next design layers.

### 3. Application Patterns

Application patterns convert domain design into a delivery shape. They answer: "If we build this capability as an app, how should the system be organized?"

An application pattern should define:

- app surfaces such as `web`, `api`, `shared`, and `workers`
- internal module boundaries inside the API
- use-case ownership
- integration style across contexts
- event and read-model strategy
- delivery sequence for implementation

This repository uses two levels of application patterns:

- a generic application pattern for reusable enterprise app structure
- a module-specific pattern when a bounded context has special needs

For `customer-profile`, the module-specific pattern specializes the generic pattern rather than starting from scratch.

### 4. Implementation Patterns

Implementation patterns turn an application pattern into a concrete technical plan.

They should define:

- which stack or starter is being used
- how that foundation maps into the local repository
- root workspace files and package layout
- environment model
- testing shape
- build and development commands
- delivery sequencing constraints

In this repository, `customer-profile` uses a `Next.js + NestJS` implementation pattern based on the `bobwares/starter-nextjs-nestjs-fullstack` foundation.

### 5. Implementation Phase

Implementation is where the planned artifacts become a runnable app inside `apps/<module>/`.

The implementation phase should:

- create the workspace root files for the app
- scaffold `web`, `api`, `shared`, `workers`, and optional support packages such as `e2e`
- implement domain-backed feature slices in the sequence described by the application pattern
- wire contracts through `shared`
- add tests, background jobs, and integration seams
- preserve the boundaries already established in requirements, DDD, and application patterns

For `customer-profile`, the repository now contains a concrete app workspace under `apps/customer-profile/` with:

- root workspace files such as `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `tsconfig.base.json`, `.env.example`, and `Makefile`
- package directories for `web`, `api`, `shared`, `workers`, and `e2e`

That current implementation state is inferred from the filesystem. The corresponding turn record for the implementation kickoff exists, but its turn artifacts are not yet finalized.

## Recommended Workflow For A New Enterprise Module

Use this sequence whenever a new order-entry capability is added:

1. Define or update the enterprise/module scope in the PRD and top-level module index.
2. Write the backend requirements in `specifications/backend/<module>/requirements.md`.
3. Write `specifications/backend/<module>/domain-design-document.md` once the bounded context is clear.
4. Create or update `specifications/web/<module>/` when the module needs dedicated frontend planning artifacts.
5. Start from `application-patterns/generic-application-pattern.md` and derive `application-patterns/<module>-application-pattern.md`.
6. Choose a stack and create `implementation-patterns/<module>-<stack>-implementation-pattern.md`.
7. Build the runnable workspace in `apps/<module>/`.
8. Implement features in slices that follow the application-pattern delivery order.
9. Add integration, observability, operability, and hardening after the domain boundaries are stable.

This keeps enterprise design decisions visible before code generation or framework work begins.

## Project Memory And Recorded Steps

The local project memory for this repository lives in `ai/agentic-pipeline/turns/` and `ai/agentic-pipeline/turns_index.csv`.

Those artifacts show the actual steps taken so far:

| Turn | Recorded Outcome | Meaning In The Workflow |
|------|------------------|-------------------------|
| 1 | Create initial workspace scaffold and draft order entry requirements | Established the repo direction and top-level PRD/specification intent |
| 2 | Reorganize specifications into module requirements and add top-level spec index | Broke the enterprise problem into module-level requirements |
| 3 | Flatten apps directory and create customer-profile app workspace | Defined the target app shape under `apps/` |
| 4 | Create customer-profile application pattern from requirements and domain design | Derived the first module-specific application pattern |
| 5 | Create generic application pattern from customer-profile pattern | Extracted a reusable enterprise app pattern from the first module |
| 6 | Implementation kickoff for `customer-profile` | Began moving from pattern documents into runnable code and workspace scaffolding |
| 7 | Add a root `.gitignore` | Repository hygiene, not a planning phase |

Turn 6 is only partially recorded in the turn artifacts, but the repository contents show that implementation work has started under `apps/customer-profile/`.

## Current Repository Layout

```text
.claude/
  prds/
specifications/
  README.md
  backend/
    README.md
    customer-profile/
      requirements.md
      domain-design-document.md
    products/
      requirements.md
    inventory/
      requirements.md
    orders/
      requirements.md
    shipping/
      requirements.md
    payment/
      requirements.md
    non-functional/
      requirements.md
  web/
    customer-profile/
      README.md
      login.md
      registration.md
    products/
      README.md
    inventory/
      README.md
    orders/
      README.md
    shipping/
      README.md
    payment/
      README.md
    landing-page/
      ui-spec.md
application-patterns/
  README.md
  generic-application-pattern.md
  customer-profile-application-pattern.md
implementation-patterns/
  README.md
  customer-profile-nextjs-nestjs-implementation-pattern.md
apps/
  README.md
  customer-profile/
    package.json
    pnpm-workspace.yaml
    turbo.json
    tsconfig.base.json
    .env.example
    Makefile
    web/
    api/
    shared/
    workers/
    e2e/
ai/
  agentic-pipeline/
    turns/
    turns_index.csv
```

## Where To Start

- To understand the business scope, start with `specifications/README.md`.
- To understand the module architecture, start with `application-patterns/README.md`.
- To understand the technical scaffold approach, start with `implementation-patterns/README.md`.
- To understand what has already been done in this repo, read `ai/agentic-pipeline/turns_index.csv` and the corresponding turn directories.
