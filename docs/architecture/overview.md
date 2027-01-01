# Architecture overview

## Direction

CampaignOS starts as a modular monolith with a separately runnable worker. The Next.js application owns user-facing routes and authenticated API endpoints. Domain boundaries live in packages so modules can be extracted later without beginning with distributed-system complexity.

## Runtime components

- Web: Next.js App Router, TypeScript.
- Persistence: PostgreSQL with Drizzle migrations.
- Authentication: Better Auth, with application-level authorisation.
- Cache and jobs: Redis plus a worker process.
- Assets: private S3-compatible object storage.
- Delivery: containerised deployment behind a TLS-terminating reverse proxy.

## Tenant boundary

Every organisation-owned record must carry an organisation identifier. Requests resolve a verified membership and role before domain operations. PostgreSQL row-level security is a second enforcement layer; missing tenant context must deny access. Worker jobs carry an explicit tenant identifier and re-establish tenant context before reading or writing data.

## Provider boundary

Advertising providers are adapters behind a common contract. Provider eligibility, advertiser verification, creative review, submission and delivery are distinct states. Integrations must respect provider policy and regional law; no policy bypass is permitted.

## Delivery sequence

Build identity and tenant foundations before campaign functionality. Add PostGIS only when the geographic reporting milestone begins. Keep payment and advertising integrations out of the initial foundation release.
