# P-10 — Foundation (Next.js migration & design system)

**Phase:** 1 · **Branch:** `P-10` · **Status:** ✅ done

## Goal

Move to Next.js with the modular architecture and design tokens, port existing content into the typed content layer, fix known bugs, and get a first deploy on Vercel.

## Scope

**In scope**

- Next.js App Router + TypeScript + Tailwind v4 + Framer Motion; remove Vite
- Folder structure per `docs/architecture.md`
- Design tokens (`@theme`), fonts via `next/font`, dark/light theme without flash
- UI primitives: Button, Card, Tag, Badge, Section, Container, BentoTile, ThemeToggle
- `src/content/*` typed, seeded from FS+AI CV
- `config/sections.ts` registry; existing sections ported onto primitives (visual redesign comes in P-11)
- Bug fixes: `isMobile`, dead nav links/buttons, duplicate ids, profile photo optimised (`next/image`), lint `any` errors
- SEO: metadata, title template, favicon, `sitemap.ts`, `robots.ts`
- Vercel deploy

**Out of scope**

- New section designs (P-11), projects (P-12), ⌘K / role switch (P-13)

## Tasks

- [x] Scaffold Next.js, migrate config (ESLint, Prettier, TS)
- [x] Tokens + fonts + theme provider
- [x] UI primitives
- [x] Content layer + types
- [x] Section registry + anchor nav
- [x] Port sections
- [x] Bug fixes
- [x] SEO files
- [x] Deploy to Vercel
- [x] Fill in any deviations in `docs/architecture.md` / `docs/design-system.md`

## Acceptance criteria

- [x] `npm run lint` 0 errors, `npm run build` passes
- [x] No copy hardcoded in `src/sections/`
- [x] Mobile layout correct on first load (no resize needed)
- [x] Every nav link scrolls to its section
- [x] Profile image < 100 KB delivered (source 16 KB WebP, served resized by `next/image`)
- [x] Live on Vercel: https://hemant-kaushik.vercel.app

## Inputs needed

Optional: new profile photo
