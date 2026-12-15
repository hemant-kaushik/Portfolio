# Hemant Kaushik — Portfolio

Personal portfolio of **Hemant Kaushik, Full-Stack + AI Engineer**.

**Live:** https://hemant-kaushik.vercel.app

> 🚧 Being rebuilt in phases. See [`docs/plan.md`](docs/plan.md) for scope and status.

## Stack

**Next.js 16** (App Router) + TypeScript + Tailwind v4 + Framer Motion, deployed on **Vercel**.

## Getting started

```bash
npm install
npm run dev      # start dev server at http://localhost:3000
npm run lint     # lint
npm run build    # type-check + production build
```

## Docs

| Doc                                              | What it covers                                    |
| ------------------------------------------------ | ------------------------------------------------- |
| [`docs/plan.md`](docs/plan.md)                   | Phases, decisions, status                         |
| [`docs/architecture.md`](docs/architecture.md)   | Folder structure, content layer, section registry |
| [`docs/design-system.md`](docs/design-system.md) | Tokens, typography, components, motion            |
| [`docs/content-guide.md`](docs/content-guide.md) | Editing content, adding a project                 |
| [`docs/features/`](docs/features/)               | Per-phase `feature.md` + `keep-in-mind.md`        |
| [`CLAUDE.md`](CLAUDE.md)                         | Rules for AI-assisted development                 |

## Workflow

Every phase is docs-first: create `docs/features/P-<n>-<slug>/` from the template, implement, then update `docs/plan.md`.
