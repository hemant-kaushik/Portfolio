# P-9 — Foundation (Next.js migration & design system)

**Phase:** 1 · **Branch:** `P-9` · **Status:** ⬜ not started

## Goal
Move to Next.js with the modular architecture and design tokens, port existing content into the typed content layer, fix known bugs, and get a first deploy on Vercel.

## Scope
**In scope**
- Next.js App Router + TypeScript + Tailwind v4 + Framer Motion; remove Vite
- Folder structure per `docs/architecture.md`
- Design tokens (`@theme`), fonts via `next/font`, dark/light theme without flash
- UI primitives: Button, Card, Tag, Badge, Section, Container, BentoTile, ThemeToggle
- `src/content/*` typed, seeded from FS+AI CV
- `config/sections.ts` registry; existing sections ported onto primitives (visual redesign comes in P-10)
- Bug fixes: `isMobile`, dead nav links/buttons, duplicate ids, profile photo optimised (`next/image`), lint `any` errors
- SEO: metadata, title template, favicon, `sitemap.ts`, `robots.ts`
- Vercel deploy

**Out of scope**
- New section designs (P-10), projects (P-11), ⌘K / role switch (P-12)

## Tasks
- [ ] Scaffold Next.js, migrate config (ESLint, Prettier, TS)
- [ ] Tokens + fonts + theme provider
- [ ] UI primitives
- [ ] Content layer + types
- [ ] Section registry + anchor nav
- [ ] Port sections
- [ ] Bug fixes
- [ ] SEO files
- [ ] Deploy to Vercel
- [ ] Fill in any deviations in `docs/architecture.md` / `docs/design-system.md`

## Acceptance criteria
- [ ] `npm run lint` 0 errors, `npm run build` passes
- [ ] No copy hardcoded in `src/sections/`
- [ ] Mobile layout correct on first load (no resize needed)
- [ ] Every nav link scrolls to its section
- [ ] Profile image < 100 KB delivered
- [ ] Preview URL live on Vercel

## Inputs needed
Optional: new profile photo
