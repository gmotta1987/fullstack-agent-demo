---
name: fullstack-testing-harness
description: Run and extend automated tests across unit, integration, contract, and end-to-end layers for the monorepo.
license: MIT
metadata:
  testing: ["vitest", "playwright", "pact"]
---

# Fullstack Testing Harness

Apply this skill before merging or releasing changes to guarantee coverage.

## Test Suite Overview

| Layer | Command | Purpose |
| ----- | ------- | ------- |
| Unit | `pnpm run test` | Pure functions, React components with mocks |
| Integration | `pnpm run test:integration` | Service-to-service boundaries (API + DB) |
| Contract | `pnpm run test:contract` | Ensures API schema consistency with consumers |
| E2E | `pnpm run test:e2e` | User journeys via Playwright |
| Visual | `pnpm run test:visual` | Storybook image diffs |

## Baseline Commands

```bash
pnpm run lint
pnpm run test -- --coverage
pnpm run test:integration -- --changed
pnpm run test:e2e -- --headed --project chromium
```

## Extending Coverage

1. **Add Contract Tests**
   ```bash
   pnpm run contract:generate --consumer web --provider api
   pnpm run test:contract
   ```
2. **Record Playwright Trace**
   ```bash
   pnpm run test:e2e -- --trace on --project chromium --grep "@critical"
   ```
3. **Observe Failing Tests**
   ```bash
   pnpm run test:e2e -- --debug --project chromium
   ```

## Best Practices

- Keep fixtures under `tests/fixtures/` and reset them between suites.
- Record flake root causes in `docs/testing/flakes.md` with remediation steps.
- Gate merges on green CI; re-run unstable suites proactively.

## References

- [Release Readiness Workflow](../../../workflows/release-readiness.md)
- [Bug Triage Workflow](../../../workflows/bug-triage.md)
- [Code Review Prompt](../../prompts/code-review.md)
