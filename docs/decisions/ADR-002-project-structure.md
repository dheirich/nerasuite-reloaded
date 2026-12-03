# ADR-002 — Project Structure

**Status:** Accepted  
**Date:** 2026-12-03  
**Project:** NeraSuite

## Context

NeraSuite requires a maintainable, modular and scalable application architecture based on Next.js App Router.

## Decision

The application uses a root-based directory structure with clear separation of responsibilities.

| Directory     | Responsibility                |
| ------------- | ----------------------------- |
| `app/`        | Routing, pages and layouts    |
| `components/` | Presentation components       |
| `config/`     | Application configuration     |
| `features/`   | Domain-specific functionality |
| `lib/`        | Shared utilities              |
| `messages/`   | Translation resources         |
| `types/`      | Shared TypeScript definitions |
| `public/`     | Static assets                 |
| `docs/`       | Technical documentation       |
| `saves/`      | Design resources              |

## Architecture Principles

- Separation of concerns
- Server Components by default
- Reusable UI components
- Strict TypeScript configuration
- Root-based imports using the `@/` alias
- Progressive architectural expansion

## Alternatives Considered

- Source directory architecture (`src/`)
- Monorepo architecture
- Separate frontend and backend applications

## Consequences

- Clear module responsibilities
- Improved maintainability
- Consistent import conventions
- Architectural boundaries must be maintained during development.

Additional directories will be introduced when required.
