---
name: database-migration-guardrails
description: Plan, implement, and validate relational database migrations with rollback and observability safeguards.
license: MIT
metadata:
  db: postgresql
---

# Database Migration Guardrails

Use this skill when changing schemas, indexes, or data in the primary PostgreSQL database.

## Safety Checklist

1. Create migration files with timestamps:
   ```bash
   pnpm run prisma migrate dev --name <change-name>
   ```
2. Generate rollback script alongside forward migration:
   ```bash
   pnpm run prisma migrate diff --from-schema services/api/prisma/schema.prisma --to-schema services/api/prisma/schema.prisma --script > services/api/migrations/<timestamp>_<change-name>_rollback.sql
   ```
3. Validate migration plan on a production clone:
   ```bash
   pnpm run db:clone staging
   pnpm run db:migrate -- --env staging
   ```
4. Benchmark query impact:
   ```bash
   pnpm run db:profile -- --query-file scripts/profiles/<query>.sql
   ```

## Deployment Protocol

- Coordinate schema changes with backend and frontend owners.
- Update ORM models, DTOs, and API documentation.
- Monitor database dashboards (locks, query latency, replication lag) during rollout.
- Keep migrations idempotent; avoid irreversible destructive actions without explicit approval.

## Post-Deployment

- Remove feature flags once migration is stable.
- Archive metrics and anomalies in `docs/migrations/log.md`.
- Update data diagrams in `docs/architecture/`.

## References

- [Feature Development Workflow](../../../workflows/feature-development.md)
- [Security Hardening Workflow](../../../workflows/security-hardening.md)
