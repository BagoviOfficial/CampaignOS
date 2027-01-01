# BAGOVI CampaignOS

**CampaignOS** is a multi-tenant campaign operations platform developed by **BAGOVI TECHNOLOGIES**. It is intended to help political parties, candidates and authorised campaign teams organise campaign work, approvals, budgets, advertising-provider integrations and compliance in one secure workspace.

> **Project status:** Early development — foundation work in progress. This repository is not yet a production-ready campaign platform.

## Product principles

- Tenant isolation is enforced in both application code and PostgreSQL, not merely in the interface.
- Least-privilege access, multi-factor authentication for privileged accounts and auditable administrative actions.
- Regional and aggregate campaign reporting; no covert individual political-opinion profiling or sensitive personal-data targeting.
- Advertising is distributed only through eligible, authorised third-party providers and in accordance with their current policies and applicable law.
- Privacy by design, data minimisation, retention controls and transparent disclosures.
- A modular monolith first, with independently deployable background workers where needed.

## Initial market and compliance

Kenya is the initial market. The product must be assessed against the Kenya Data Protection Act, applicable ODPC requirements, electoral rules and each advertising provider's political-advertising policies before production use. Provider approval, advertiser verification, creative approval and campaign delivery are separate states.

CampaignOS does not guarantee that a particular provider will accept political advertising in a given jurisdiction or account.

## Planned technology

- Next.js App Router and TypeScript
- PostgreSQL; PostGIS when geographic features are introduced
- Drizzle ORM
- Better Auth
- Redis for caching and background-job coordination
- Tailwind CSS and shadcn/ui
- Docker and GitHub Actions

Exact dependency versions will be pinned and validated during implementation.

## Development roadmap

### v0.1.0 — SaaS Foundation
1. Repository and application scaffolding.
2. Authentication and secure platform-admin bootstrap.
3. Multi-tenant organisations, membership, invitations and role-based access.
4. PostgreSQL tenant isolation and automated cross-tenant tests.
5. Platform administration and organisation workspace shell.
6. Audit logging, CI, security checks, deployment and recovery documentation.

Provider integrations, M-Pesa, advanced analytics, geographic reporting and publisher marketplace functionality are outside this first milestone.

## Repository layout

The codebase will use a pnpm/Turborepo workspace:

- `apps/web` — Next.js application
- `apps/worker` — background job worker
- `packages/*` — domain modules and shared infrastructure
- `infrastructure/*` — local and deployment infrastructure
- `docs/*` — architecture, security, API and operations documentation
- `tests/*` — unit, integration, tenancy, security and end-to-end tests

## Local development

The setup guide will be added with the first executable application scaffold. Never commit real credentials, provider tokens, personal data, voter data or production exports. Copy `.env.example` to a local environment file and supply secrets through a secure local or deployment secret store.

## Security reporting

Do not publish exploitable vulnerabilities, credentials or private campaign data in public issues. Report security concerns privately to the repository maintainers.

## Licence

Copyright © BAGOVI TECHNOLOGIES. All rights reserved. No licence to use, copy, modify or distribute this software is granted unless expressly authorised in writing by BAGOVI TECHNOLOGIES.
