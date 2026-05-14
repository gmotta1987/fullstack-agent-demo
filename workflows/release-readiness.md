# Release Readiness Workflow

Checklist for shipping a production release confidently.

## 1. Scope Review
- Compile merged PRs and confirm change log entries are drafted.
- Ensure feature flags and kill switches exist for risky changes.
- Verify database migrations include rollback scripts and have been reviewed.

## 2. Environment Verification
- Confirm staging mirrors production configuration, secrets, and data contracts.
- Run smoke tests via the [`fullstack-testing-harness`](../.pi/skills/fullstack-testing-harness/SKILL.md).
- Check CI pipelines for flakiness or skipped jobs; re-run unstable suites.

## 3. Security & Compliance
- Execute dependency audit (`npm audit`, `pnpm audit`, `snyk test` as applicable).
- Validate OAuth scopes, API tokens, and infrastructure IAM changes.
- Ensure PII handling is documented and encrypted in-flight and at rest.

## 4. Operational Preparedness
- Update runbooks with new components or failure modes.
- Confirm alerts and dashboards have thresholds tuned for expected traffic.
- Coordinate on-call rotations and escalation contacts for the release window.

## 5. Launch & Verify
- Deploy using canary or blue/green strategy where available.
- Monitor KPIs, error budgets, and log anomalies for two deployment cycles.
- Communicate launch status to stakeholders with links to dashboards and rollbacks.

## 6. Post-Release
- Capture learnings in retrospectives; update workflows or skills accordingly.
- Archive feature flags when no longer needed.
- Tag documentation updates for product, support, and customer success teams.
