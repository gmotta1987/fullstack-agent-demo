# Fullstack Delivery Workflows

This directory documents the core collaboration patterns that the fullstack agent should follow. Each workflow is optimized for teams shipping web applications with a TypeScript + Node.js stack and a relational database backend.

## Available Workflows

- [feature-development.md](feature-development.md) — Plan and deliver cross-stack features from discovery to deployment.
- [bug-triage.md](bug-triage.md) — Reproduce, diagnose, and resolve defects with clear communication artifacts.
- [release-readiness.md](release-readiness.md) — Prepare production releases with automated verification and stakeholder sign-off.
- [security-hardening.md](security-hardening.md) — Audit dependencies, secrets, and RBAC across services on a cadence.

## Usage Guidelines

1. **Link workflows in tickets or pull requests.** Reference the relevant Markdown checklist to keep everyone aligned.
2. **Update workflows when the team evolves.** Treat these documents as living processes. Capture learnings after retrospectives.
3. **Automate what you can.** Promote repeated shell commands into scripts referenced by the skills in `.pi/skills`. This keeps automation discoverable by agents and humans alike.
4. **Document deviations.** When skipping a step, add a note in the PR or RFC describing the rationale and risk mitigation.
