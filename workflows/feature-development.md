# Feature Development Workflow

A repeatable process for delivering cross-stack product increments.

## 1. Discover & Align
- Review product brief, user stories, and acceptance criteria.
- Identify affected frontend routes, backend endpoints, data models, and third-party integrations.
- Create or update architecture sketches in `docs/architecture/` if the feature crosses bounded contexts.
- Capture open questions in the RFC or ticket checklist.

## 2. Plan Implementation
- Draft a thin vertical slice touching API, persistence, and UI layers.
- Map API contract updates to shared `@types` packages and OpenAPI specs.
- Define telemetry metrics and experiment flags required for rollout.
- Add migration strategy (forward + rollback) to the database change section.

## 3. Execute Safely
- Scaffold frontend components using the [`frontend-scaffolding` skill](../.pi/skills/frontend-scaffolding/SKILL.md).
- Implement backend changes behind feature flags; prefer incremental PRs.
- Write or update data access layers with defensive validation.
- Maintain idempotent migrations; store them in `services/api/migrations` with documentation.

## 4. Validate
- Run `npm run lint`, `npm run test`, and `npm run test:e2e` locally.
- Execute affected contract tests or Pact suites.
- Capture manual QA notes (browser/device matrix, accessibility checks) in the ticket.
- Update screenshots or fixtures referenced by Storybook or Playwright.

## 5. Deploy & Monitor
- Coordinate rollout in release channel; ensure CI passes on main branch.
- Verify production telemetry dashboards and alert thresholds.
- Schedule post-deployment review to confirm metrics and log anomalies.

## 6. Document & Close
- Update README, API docs, and changelog entries.
- Post summary in team channel with links to PRs, migrations, and dashboards.
- Archive open questions with resolutions in the RFC.
