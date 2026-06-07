# Projeto de Demonstração de Agente Fullstack

Este repositório demonstra uma configuração de agente de codificação `pi` e para `claude-code` totalmente instrumentada para equipes fullstack. Ele inclui skills, fluxos de trabalho (workflows), prompts e padrões de documentação no escopo do projeto que modelam como colaborar com um agente de codificação de IA de forma segura e eficiente.

## Começando (Getting Started)

1. Instale o [`@mariozechner/pi-coding-agent`](https://www.npmjs.com/package/@mariozechner/pi-coding-agent) ou claude-code e autentique-se.
2. Clone ou copie este diretório e abra-o em seu terminal.
3. Inicie o `pi` ou `claude-code` na raiz do projeto:
   ```bash
   cd fullstack-agent-demo
   pi
   ```
4. Na inicialização, o agente carrega o `AGENTS.md`, as skills do projeto, workflows e prompts para que ele entenda as regras da casa.

## Mapa do Repositório

```
.
├── AGENTS.md                  # Guardrails de execução para o agente
├── README.md                  # Você está aqui
├── docs/                      # Documentação compartilhada (humanos + agentes)
│   ├── architecture/          # Rascunhos de arquitetura
│   ├── incidents/             # Modelo para relatórios de incidentes
│   ├── migrations/            # Log de execução de migrações
│   ├── testing/               # Rastreador de testes intermitentes (flakes)
│   ├── assumptions.md         # Log contínuo de premissas/suposições
│   └── ui-catalog.md          # Catálogo de componentes
├── workflows/                 # Playbooks de execução
│   ├── README.md              # Como usar os workflows
│   ├── bug-triage.md
│   ├── feature-development.md
│   ├── release-readiness.md
│   └── security-hardening.md
└── .pi/
    ├── settings.json          # Configurações do agente no escopo do projeto
    ├── prompts/               # Templates de prompt expostos como /commands
    └── skills/                # Skills do Agente (compatíveis com AgentSkills.io)
        ├── backend-diagnostics/
        ├── database-migration-guardrails/
        ├── frontend-scaffolding/
        └── fullstack-testing-harness/
```

## Configurações do Agente Explicadas (`.pi/settings.json`)

| Configuração                    | Valor                                                            | Por que é importante para equipes fullstack                                                               |
| ------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `defaultProvider`               | `anthropic`                                                      | Opta por padrões de raciocínio fortes, mantendo a possibilidade de sobrescritas específicas por provedor. |
| `defaultModel`                  | `claude-3-7-sonnet`                                              | Equilibra latência vs. profundidade de raciocínio para trabalhos mistos de frontend/backend.              |
| `defaultThinkingLevel`          | `medium`                                                         | Fornece raciocínio passo a passo sem custos excessivos.                                                   |
| `enableSkillCommands`           | `true`                                                           | Registra skills como `/skill:<nome>` para invocação manual rápida.                                        |
| `steeringMode` / `followUpMode` | `one-at-a-time`                                                  | Evita que prompts na fila se acumulem enquanto o agente está no meio de uma alteração.                    |
| `transport`                     | `auto`                                                           | Permite que o `pi` negocie SSE vs. WebSocket com base no suporte do provedor.                             |
| `enabledModels`                 | `claude`, `gpt-4o-mini`, `gemini-2.0-flash`, `deepseek-coder-v3` | Rotação curada para testes e benchmarks entre diferentes fornecedores.                                    |
| `compaction.reserveTokens`      | `12000`                                                          | Deixa espaço para diffs/testes ricos quando o contexto se torna muito grande.                             |
| `compaction.keepRecentTokens`   | `16000`                                                          | Mantém as alterações mais recentes sem resumo durante sessões longas.                                     |
| Bloco `retry`                   | 3 tentativas, 1.5s de atraso base                                | Lida com respostas intermitentes do provedor sem intervenção humana.                                      |
| `terminal.showImages`           | `true`                                                           | Permite que capturas de tela inline ou referências de design sejam exibidas na interface do terminal.     |
| `images.autoResize`             | `true`                                                           | Evita que ativos (assets) superdimensionados sobrecarreguem as requisições.                               |
| `markdown.codeBlockIndent`      | dois espaços                                                     | Segue os guias de estilo de documentação usados no projeto.                                               |

Ajuste o JSON para alinhar com suas escolhas de provedor (ex: trocar para `openai/gpt-4o` ou `google/gemini-2.0-pro`).

## Guardrails (`AGENTS.md`)

O arquivo raiz `AGENTS.md` impõe comportamentos básicos:

- Exige um plano, testes e atualizações de contrato antes de fazer o merge.
- Direciona o agente para documentos de workflow e arquivos de skill em vez de improvisar comandos.
- Registra as suposições/premissas no `docs/assumptions.md` para rastreabilidade.

## Visão Geral das Skills (`.pi/skills/`)

Cada skill segue a [Especificação Agent Skills](https://agentskills.io/specification) e documenta workflows reproduzíveis:

| Skill                                                                                | Caso de Uso                         | Destaques                                                                                     |
| ------------------------------------------------------------------------------------ | ----------------------------------- | --------------------------------------------------------------------------------------------- |
| [`frontend-scaffolding`](.pi/skills/frontend-scaffolding/SKILL.md)                   | Criar features em React/Vite        | Gerador de componentes, comandos Storybook + acessibilidade, orientações sobre design tokens. |
| [`backend-diagnostics`](.pi/skills/backend-diagnostics/SKILL.md)                     | Investigar incidentes na API        | Atalhos de logs/métricas, validação de contratos, hooks para documentação de incidentes.      |
| [`database-migration-guardrails`](.pi/skills/database-migration-guardrails/SKILL.md) | Enviar alterações de schema seguras | Geração de rollback, validação em staging, profiling de performance.                          |
| [`fullstack-testing-harness`](.pi/skills/fullstack-testing-harness/SKILL.md)         | Manter testes abrangentes           | Matriz de testes em camadas, rastreamento de flakes, comandos de cobertura e2e + contrato.    |

Estenda essas skills com scripts ou documentos adicionais quando novos cenários surgirem.

## Playbooks de Workflow (`workflows/`)

Os workflows capturam acordos entre equipes que o agente deve consultar:

- **Desenvolvimento de Features (Feature Development)** — Da descoberta ao deploy, com planejamento de migração e telemetria.
- **Triagem de Bugs (Bug Triage)** — Recepção estruturada, reprodução, correção e prevenção.
- **Prontidão para Lançamento (Release Readiness)** — Checklist de lançamento abrangendo segurança, operações e comunicação.
- **Fortalecimento de Segurança (Security Hardening)** — Revisão de segurança cadenciada e etapas de correção.

Vincule esses documentos em tickets (chamados) ou peça ao agente para consultá-los durante o planejamento.

## Templates de Prompt (`.pi/prompts/`)

- [`code-review.md`](.pi/prompts/code-review.md) — Rúbrica de revisão estruturada com foco em contratos, migrações, observabilidade e segurança.
- [`architecture-brief.md`](.pi/prompts/architecture-brief.md) — Template rápido para resumir o impacto no sistema antes da implementação.

Invoque com `/code-review` ou `/architecture-brief` dentro do `pi`.

## Documentação Compartilhada (`docs/`)

Referências centralizadas que humanos e o agente mantêm atualizadas:

- Diagramas de arquitetura em `docs/architecture/`
- Relatórios de incidentes em `docs/incidents/`
- Status de migração em `docs/migrations/log.md`
- Flakes de teste rastreados via `docs/testing/flakes.md`
- Catálogo de componentes de UI em `docs/ui-catalog.md`

## Customizando para sua Equipe

- Altere gerenciadores de pacotes Node ou scripts nas skills para corresponder às suas ferramentas (npm, yarn, turbo, etc.).
- Adicione skills específicas de serviços (ex: `payments-settlement`, `ml-model-serving`).
- Expanda workflows com etapas específicas do domínio (apps mobile, pipelines de dados).
- Publique esta configuração como um pacote `pi` adicionando um `package.json` com um manifesto `pi`.

## Contribuindo com Melhorias

1. Atualize o Markdown da skill/workflow relevante.
2. Reflita novos comandos ou proteções no `AGENTS.md`.
3. Documente a justificativa no `README.md` para que novos colegas de equipe e agentes herdem o contexto.

Esta demonstração fornece uma base sólida para incorporar a colaboração com IA em um processo de entrega fullstack. Personalize-o incrementalmente e mantenha a documentação evoluindo com sua equipe.

# fullstack-agent-demo
