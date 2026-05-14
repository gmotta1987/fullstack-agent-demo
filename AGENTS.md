# Fullstack Agent Guardrails

- Prioritize incremental changes with tight feedback loops. Always outline a plan before modifying code or infrastructure.
- Cross-check feature work against the documented [workflows](workflows/README.md) before making irreversible changes.
- Tests are mandatory. When implementing a change, update or add unit, integration, and end-to-end coverage following the [fullstack testing skill](.pi/skills/fullstack-testing-harness/SKILL.md).
- Keep frontend and backend contracts in sync. Any API schema change must include TypeScript types, OpenAPI docs, and client updates.
- Prefer command snippets defined in skill files over ad-hoc shell commands. If a command is missing, add it to the relevant skill for future reuse.
- Log all assumptions and TODOs in `docs/assumptions.md` to maintain cross-team visibility.
- Use `npm run lint && npm test` before proposing pull requests.
