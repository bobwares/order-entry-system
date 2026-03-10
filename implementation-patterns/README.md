---
title: Implementation Patterns
status: draft
created: 2026-03-09
updated: 2026-03-09
---

# Implementation Patterns

This directory contains stack-specific implementation patterns that turn an application pattern into a concrete scaffold plan.

## Available Patterns

| Pattern | Application Pattern | Foundation | Target App | Output Focus |
|---------|---------------------|------------|------------|--------------|
| Customer Profile / Next.js + NestJS | [customer-profile application pattern](../application-patterns/customer-profile-application-pattern.md) | [`bobwares/starter-nextjs-nestjs-fullstack`](https://github.com/bobwares/starter-nextjs-nestjs-fullstack) | [apps/customer-profile](../apps/customer-profile/README.md) | Workspace layout, package mapping, scripts, environment model, and delivery sequence |

## Usage

Use these patterns when moving from app planning into actual code scaffolding.

An implementation pattern should define:

- which starter or foundation is being adopted
- how the foundation maps into the local `apps/<app>/` directory
- what package and directory changes are required before feature work begins
- how testing, shared contracts, workers, and integration seams fit into the scaffold
