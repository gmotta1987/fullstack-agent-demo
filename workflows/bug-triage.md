# Bug Triage Workflow

Use this checklist to move from bug report to verified fix without surprises.

## 1. Intake
- Confirm severity, affected environments, and frequency with reporters.
- Collect reproduction assets: logs, HAR files, screenshots, or console traces.
- Check recent deployments, feature flags, and dependencies for regressions.

## 2. Reproduce
- Follow the reporter's steps; document any gaps or assumptions.
- Create a failing automated test when possible (unit, integration, or Playwright).
- Capture runtime metrics or traces illustrating the issue.

## 3. Diagnose
- Use [`backend-diagnostics`](../.pi/skills/backend-diagnostics/SKILL.md) for API and infrastructure checks.
- Compare current behavior against spec and historical baselines.
- Identify minimal code surface area causing the defect.

## 4. Fix
- Write the fix with guardrails from relevant skills (frontend, backend, migrations).
- Update or create automated tests demonstrating the resolved bug.
- Run `npm run lint`, `npm run test`, and impacted custom scripts before committing.

## 5. Verify & Communicate
- Confirm automated and manual checks pass.
- Post a summary in the incident or issue thread with root cause and mitigation.
- Tag documentation or playbooks that need updates based on learnings.

## 6. Prevent Recurrence
- Add monitoring, alerting, or feature flags to detect similar issues.
- Schedule a retro for high-severity incidents.
- If the issue stemmed from process gaps, propose an update to workflows or skills.
