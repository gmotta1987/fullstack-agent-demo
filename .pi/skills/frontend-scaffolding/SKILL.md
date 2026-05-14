---
name: frontend-scaffolding
description: Bootstrap and enhance React/Vite frontends with shared tooling, accessibility, and design system integration.
license: MIT
compatibility: Requires Node.js 20+, pnpm, and Storybook CLI.
metadata:
  tags: ["frontend", "react", "vite"]
---

# Frontend Scaffolding

Use this skill when starting or extending UI surfaces in the monorepo.

## Setup

```bash
# Install shared tooling once per workspace
pnpm install
pnpm dlx storybook@latest init --builder @storybook/builder-vite
pnpm run lint -- --fix
```

## Workflow

1. Generate a feature slice using the template script:
   ```bash
   pnpm ts-node tools/generate-component.ts --name <ComponentName> --route /feature
   ```
2. Add Storybook stories and visual regression tests:
   ```bash
   pnpm run storybook
   pnpm run test:visual
   ```
3. Enforce accessibility contracts with axe checks:
   ```bash
   pnpm run test:a11y src/features/<feature>/__tests__/accessibility.spec.ts
   ```

## Implementation Checklist

- Prefer server-driven UI data via `useSuspenseQuery` hooks from `@app/query`.
- Keep styling in `*.module.css` files using the design tokens imported from `@app/theme`.
- Update shared types in `packages/contracts` when API payloads change.
- Document new component usage in `docs/ui-catalog.md`.

## References

- [Feature Development Workflow](../../../workflows/feature-development.md)
- [Architecture Brief Prompt](../../prompts/architecture-brief.md)
