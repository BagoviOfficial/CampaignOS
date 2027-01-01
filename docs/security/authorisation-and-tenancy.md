# Authorisation and tenant isolation

## Enforcement model

CampaignOS uses defence in depth. Application authorisation and PostgreSQL row-level
security (RLS) are both required. The TypeScript helpers in @campaignos/security
provide permission checks and tenant-principal resolution; they are not a
replacement for route-level authorisation or RLS.

Every organisation-owned query must be scoped to the authenticated organisation.
The active organisation must be resolved from a verified, active membership, not
trusted from a client-supplied identifier alone. Missing identity, missing
membership, suspended membership or malformed tenant identifiers must fail closed.

## Role boundaries

Organisation roles are Owner, Admin, Campaign Manager, Finance Officer, Content
Editor, Compliance Officer, Analyst and Read-only.

Platform roles are separate from organisation roles. Platform Support must not
inherit tenant permissions. Exceptional support access requires an explicit,
time-bounded, approved and audited workflow before it is implemented.

## Database requirements before production

1. Enable RLS on every tenant-owned table.
2. Use a transaction-scoped tenant setting and SET LOCAL inside the same
   transaction as the tenant query.
3. Policies must deny access when tenant context is absent.
4. Do not use session-global tenant state with pooled connections.
5. Worker jobs must carry a tenant ID and establish tenant context per job.
6. Add cross-tenant negative tests for reads, writes, updates and deletes.
7. Keep privileged migration credentials separate from runtime credentials.

## Current milestone boundary

This milestone establishes reusable application-level RBAC and tenant identity
primitives. It does not claim that PostgreSQL RLS, authentication, membership
persistence or production tenant isolation are complete. Those are subsequent
implementation and verification tasks.
