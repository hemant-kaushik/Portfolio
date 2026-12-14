# Hemant Kaushik — Portfolio

Personal portfolio of **Hemant Kaushik, Full-Stack + AI Engineer**.

> 🚧 Being rebuilt in phases. See [`docs/plan.md`](docs/plan.md) for scope and status.

## Stack

Currently React + Vite + TypeScript + Tailwind v4 + Framer Motion. Migrating to **Next.js (App Router)** + MDX, deployed on **Vercel** (Phase 1).

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run lint     # lint
npm run build    # type-check + production build
```

## Docs

| Doc | What it covers |
|---|---|
| [`docs/plan.md`](docs/plan.md) | Phases, decisions, status |
| [`docs/architecture.md`](docs/architecture.md) | Folder structure, content layer, section registry |
| [`docs/design-system.md`](docs/design-system.md) | Tokens, typography, components, motion |
| [`docs/content-guide.md`](docs/content-guide.md) | Editing content, adding a project |
| [`docs/features/`](docs/features/) | Per-phase `feature.md` + `keep-in-mind.md` |
| [`CLAUDE.md`](CLAUDE.md) | Rules for AI-assisted development |

## Workflow

Every phase is docs-first: create `docs/features/P-<n>-<slug>/` from the template, implement, then update `docs/plan.md`.
