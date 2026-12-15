# P-9 — Docs & workflow

**Phase:** 0 · **Branch:** `P-9` · **Status:** ✅ done

## Goal

Set up the documentation and docs-first workflow so every later phase has a written plan, rules, and acceptance criteria before code is written.

## Scope

**In scope**

- `CLAUDE.md` with stack, commands, workflow, architecture/content/privacy rules
- `docs/plan.md`, `docs/architecture.md`, `docs/design-system.md`, `docs/content-guide.md`
- `docs/features/_template/` (feature.md, keep-in-mind.md)
- Draft feature folders for P-10 … P-13
- Replace the Vite boilerplate `README.md`

**Out of scope**

- Any change to app code, dependencies, or `package-lock.json`

## Tasks

- [x] CLAUDE.md
- [x] docs/plan.md
- [x] docs/architecture.md
- [x] docs/design-system.md
- [x] docs/content-guide.md
- [x] Feature templates
- [x] Feature folders P-10 … P-13 (drafts)
- [x] README.md

## Acceptance criteria

- [ ] All links between docs resolve
- [ ] `git diff main --stat` shows only `.md` files
- [ ] `npm run build` still passes (no app changes)

## Files touched

`CLAUDE.md`, `README.md`, `docs/**`

## Inputs needed

None
