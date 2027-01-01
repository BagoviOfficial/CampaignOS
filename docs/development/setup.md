# Development setup

## Requirements

- Node.js 22 LTS
- pnpm 10
- Docker Engine with Docker Compose

## Start infrastructure

```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm --filter @campaignos/web dev
```

The web application is available at http://localhost:3000. PostgreSQL and Redis are exposed on their standard local ports for development only.

## Important

The current scaffold is an early foundation, not a production deployment. Authentication, production-grade tenant isolation/RLS, migrations, role enforcement, automated tests and deployment hardening remain required before handling real campaign information. Do not use real voter, supporter or campaign personal data in this stage.
