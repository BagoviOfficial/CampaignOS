# Authorisation and tenant isolation

## Enforcement model

CampaignOS applies defence in depth: authenticated application authorisation,
verified active membership and PostgreSQL row-level security (RLS). TypeScript
RBAC helpers are not a substitute for route-level checks or database policies.

The active organisation must be resolved from a verified, active membership.
Never trust a client-supplied organisation identifier without checking membership.
Missing identity, missing membership, suspended membership or malformed tenant
identifiers must fail closed.

## Transaction-scoped tenant context

Use `withTenantTransaction` from the database package for tenant-scoped SQL.
It starts a transaction and sets `app.current_organisation_id` with
transaction-local scope. All tenant queries must execute through the supplied
transaction client. Do not use session-global tenant state with pooled
connections.

## PostgreSQL requirements

- RLS is enabled and forced on organisations and organisation_members.
- Policies compare tenant identifiers against the transaction-local setting.
- A missing setting resolves to NULL and therefore grants no tenant rows.
- Runtime database credentials must not own tenant tables and must not have
  BYPASSRLS. Migrations use a separate privileged role.
- Every future organisation-owned table must receive an RLS policy before
  application queries are introduced.
- Worker jobs must verify the tenant-bound job payload and establish context
  independently for each job.

## Current milestone boundary

This migration establishes RLS policies for the two existing organisation
tables. It does not yet implement a production runtime role, membership-backed
session authentication, all future table policies, automated PostgreSQL
integration tests or tenant-aware worker execution. Those remain release gates.
