---
name: backend-diagnostics
description: Diagnose API regressions, inspect observability signals, and validate Node.js service health during incidents.
license: MIT
metadata:
  services: ["api-gateway", "worker", "cron"]
---

# Backend Diagnostics

Use this skill whenever API responses deviate from expectations or system health checks fail.

## Pre-flight Checks

```bash
# Ensure local environment matches production settings
cp .env.example .env.local
pnpm run db:pull
pnpm run infra:status
```

## Incident Triage

1. **Logs & Metrics**
   ```bash
   pnpm run logs -- --service api-gateway --tail 200
   pnpm run metrics -- --query "rate(http_server_requests_total[5m])"
   ```
2. **Contract Verification**
   ```bash
   pnpm run openapi:lint
   pnpm run contract:test --filter <endpoint>
   ```
3. **Health Probes**
   ```bash
   curl -I https://staging.api.example.com/healthz
   pnpm run smoke -- --tag api
   ```

## Remediation Guidelines

- Roll fixes behind feature flags when touching shared modules.
- Update Prisma schema migrations in `services/api/migrations` using the [`database-migration-guardrails`](../database-migration-guardrails/SKILL.md) skill.
- Capture timeline and root cause in `docs/incidents/YYYY-MM-DD.md`.

## References

- [Bug Triage Workflow](../../../workflows/bug-triage.md)
- [Release Readiness Workflow](../../../workflows/release-readiness.md)
