# harness-sdd

Scaffold a **Spec-Driven Development (SDD)** harness for Claude Code AI agent projects in seconds.

```bash
npx harness-sdd
```

## What it does

Runs an interactive CLI that asks a few questions and generates a complete harness structure for multi-agent orchestration with Claude Code reference implementation.

## What it creates

| File | Purpose |
|------|---------|
| `CLAUDE.md` | Main Claude Code context — role rules and startup protocol |
| `AGENTS.md` | Navigation map for all agents working in the repo |
| `CHECKPOINTS.md` | Objective milestone definitions (C1–C6) |
| `feature_list.json` | Feature backlog with SDD status tracking |
| `.claude/agents/leader.md` | Leader agent — orchestration and spec ownership |
| `.claude/agents/implementer.md` | Implementer agent — code and tests per spec |
| `.claude/agents/reviewer.md` | Reviewer agent — traceability and validation |
| `docs/architecture.md` | Architecture document template |
| `docs/conventions.md` | Coding conventions template |

Optionally installs a `.git/hooks/pre-commit` placeholder.

## Requirements

- Node.js >= 18
- A git repository (`git init` first)

## Interactive prompts

| Question | Options |
|----------|---------|
| Project name | Default: current folder name |
| Tech stack | Agnostic, Node.js, Python, Go, Rust |
| Documentation language | English, Spanish |
| Install git hooks? | Yes / No |
| Author / team name | Free text |

## SDD workflow (what the harness enables)

```
pending → [spec_author] → spec_ready → ⏸ HUMAN REVIEW → in_progress → [implementer → reviewer] → done
```

Every feature with `"sdd": true` in `feature_list.json` must go through a spec phase and get human approval before any code is written.

## License

MIT
