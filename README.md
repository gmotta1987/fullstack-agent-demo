# Fullstack Agent Demo Project

This repository demonstrates a fully-instrumented pi coding agent setup for fullstack web teams. It includes project-scoped skills, workflows, prompts, and documentation patterns that model how to collaborate with an AI coding agent safely and efficiently.

## Getting Started

1. Install [`@mariozechner/pi-coding-agent`](https://www.npmjs.com/package/@mariozechner/pi-coding-agent) and authenticate with your preferred providers.
2. Clone or copy this directory and open it in your terminal.
3. Launch pi from the project root:
   ```bash
   cd fullstack-agent-demo
   pi
   ```
4. At startup the agent loads `AGENTS.md`, project skills, workflows, and prompts so it understands the house rules.

## Repository Map

```
.
├── AGENTS.md                  # Runtime guardrails for the agent
├── README.md                  # You're here
├── docs/                      # Shared human + agent documentation
│   ├── architecture/          # Architecture sketches
│   ├── incidents/             # Incident reports template
│   ├── migrations/            # Migration execution log
│   ├── testing/               # Test flake tracker
│   ├── assumptions.md         # Ongoing assumptions log
│   └── ui-catalog.md          # Component catalog
├── workflows/                 # Execution playbooks
│   ├── README.md              # How to use workflows
│   ├── bug-triage.md
│   ├── feature-development.md
│   ├── release-readiness.md
│   └── security-hardening.md
└── .pi/
    ├── settings.json          # Project-scoped agent settings
    ├── prompts/               # Prompt templates exposed as /commands
    └── skills/                # Agent Skills (AgentSkills.io compliant)
        ├── backend-diagnostics/
        ├── database-migration-guardrails/
        ├── frontend-scaffolding/
        └── fullstack-testing-harness/
```

## Agent Settings Explained (`.pi/settings.json`)

| Setting | Value | Why it matters for fullstack teams |
| ------- | ----- | ---------------------------------- |
| `defaultProvider` | `anthropic` | Opts into strong reasoning defaults while keeping provider-specific overrides available. |
| `defaultModel` | `claude-3-7-sonnet` | Balanced latency vs. reasoning depth for mixed frontend/backend work. |
| `defaultThinkingLevel` | `medium` | Provides step-by-step reasoning without runaway cost. |
| `enableSkillCommands` | `true` | Registers skills as `/skill:<name>` for quick manual invocation. |
| `steeringMode` / `followUpMode` | `one-at-a-time` | Prevents queued prompts from piling up while the agent is mid-change. |
| `transport` | `auto` | Lets pi negotiate SSE vs. WebSocket based on provider support. |
| `enabledModels` | `claude`, `gpt-4o-mini`, `gemini-2.0-flash`, `deepseek-coder-v3` | Curated rotation for cross-vendor testing and benchmarking. |
| `compaction.reserveTokens` | `12000` | Leaves room for rich diffs/tests when contexts grow large. |
| `compaction.keepRecentTokens` | `16000` | Keeps latest changes un-summarized during long sessions. |
| `retry` block | 3 attempts, 1.5s base delay | Handles flaky provider responses without human intervention. |
| `terminal.showImages` | `true` | Allows inline screenshots or design references to display in the terminal UI. |
| `images.autoResize` | `true` | Prevents oversized assets from bloating requests. |
| `markdown.codeBlockIndent` | two spaces | Matches documentation style guides used in the project. |

Adjust the JSON to align with your provider choices (e.g., swap in `openai/gpt-4o` or `google/gemini-2.0-pro`).

## Guardrails (`AGENTS.md`)

The root `AGENTS.md` enforces baseline behaviors:
- Require a plan, tests, and contract updates before merging.
- Point the agent to workflow documents and skill files instead of improvising commands.
- Capture assumptions in `docs/assumptions.md` for traceability.

## Skills Overview (`.pi/skills/`)

Each skill follows the [Agent Skills specification](https://agentskills.io/specification) and documents repeatable workflows:

| Skill | Use Case | Highlights |
| ----- | -------- | ---------- |
| [`frontend-scaffolding`](.pi/skills/frontend-scaffolding/SKILL.md) | Spin up React/Vite features | Component generator, Storybook + accessibility commands, design token guidance. |
| [`backend-diagnostics`](.pi/skills/backend-diagnostics/SKILL.md) | Investigate API incidents | Log/metrics shortcuts, contract validation, incident documentation hooks. |
| [`database-migration-guardrails`](.pi/skills/database-migration-guardrails/SKILL.md) | Ship safe schema changes | Rollback generation, staging validation, performance profiling. |
| [`fullstack-testing-harness`](.pi/skills/fullstack-testing-harness/SKILL.md) | Maintain comprehensive tests | Layered test matrix, flake tracking, contract + e2e coverage commands. |

Extend these skills with scripts or additional docs when new scenarios emerge.

## Workflow Playbooks (`workflows/`)

Workflows capture cross-team agreements that the agent references:
- **Feature Development** — From discovery to deployment with migration planning and telemetry.
- **Bug Triage** — Structured intake, reproduction, fix, and prevention.
- **Release Readiness** — Launch checklist spanning security, operations, and communication.
- **Security Hardening** — Cadenced security review and remediation steps.

Link these documents in tickets or request the agent to consult them during planning.

## Prompt Templates (`.pi/prompts/`)

- [`code-review.md`](.pi/prompts/code-review.md) — Structured review rubric focusing on contracts, migrations, observability, and security.
- [`architecture-brief.md`](.pi/prompts/architecture-brief.md) — Quick template for summarizing system impact before implementation.

Invoke with `/code-review` or `/architecture-brief` inside pi.

## Shared Documentation (`docs/`)

Centralized references that both humans and the agent keep current:
- Architecture diagrams under `docs/architecture/`
- Incident write-ups in `docs/incidents/`
- Migration status in `docs/migrations/log.md`
- Testing flakes tracked via `docs/testing/flakes.md`
- UI component catalog in `docs/ui-catalog.md`

## Customizing for Your Team

- Swap Node package managers or scripts in the skills to match your tooling (npm, yarn, turbo, etc.).
- Add service-specific skills (e.g., `payments-settlement`, `ml-model-serving`).
- Expand workflows with domain-specific steps (mobile apps, data pipelines).
- Publish this setup as a pi package by adding a `package.json` with a `pi` manifest.

## Contributing Improvements

1. Update the relevant skill/workflow Markdown.
2. Reflect new commands or guards in `AGENTS.md`.
3. Document rationale in `README.md` so new teammates and agents inherit the context.

This demo provides a solid foundation for embedding AI collaboration into a fullstack delivery process. Customize it incrementally and keep the documentation evolving with your team.
# fullstack-agent-demo
