# Portfolio Rebuild — Master Plan

> Source of truth for scope, decisions, and status. Update the status table at the end of every phase.

## Goal

A modular, professional portfolio that positions Hemant Kaushik as a **Full-Stack + AI Engineer**, built around real production work: an ERP in production at 10 organisations, an MCP server with a custom OAuth 2.1 authorization server, and RAG assistants.

## Decisions

| Topic        | Decision                                                                                                                           |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Framework    | Migrate from Vite SPA to **Next.js (App Router)**                                                                                  |
| Headline     | **Full-Stack + AI Engineer**                                                                                                       |
| Projects     | Omnisync, WaahBooks, Cooler Master (client, links + dashboard screenshots + diagrams) and **hireloop** (only side project for now) |
| AI chat      | **Not included**                                                                                                                   |
| Hosting      | **Vercel**: https://hemant-kaushik.vercel.app (no custom domain). `main` = production; other branches get preview URLs             |
| Theme        | Dark-first, light theme available                                                                                                  |
| Phone number | Not shown on site                                                                                                                  |
| Docs         | Docs-first workflow: every phase has `feature.md` + `keep-in-mind.md`                                                              |

## Status

Legend: ⬜ not started · 🟡 in progress · ✅ done

| Phase                  | Branch | Status | Feature doc                                           |
| ---------------------- | ------ | ------ | ----------------------------------------------------- |
| 0. Docs & workflow     | `P-9`  | ✅     | [feature](features/P-9-docs-workflow/feature.md)      |
| 1. Foundation          | `P-10` | ✅     | [feature](features/P-10-foundation/feature.md)        |
| 2. Core sections       | `P-11` | 🟡     | [feature](features/P-11-core-sections/feature.md)     |
| 3. Work & case studies | `P-12` | 🟡     | [feature](features/P-12-work-case-studies/feature.md) |
| 4. Polish & launch     | `P-13` | ⬜     | [feature](features/P-13-polish-launch/feature.md)     |

## Phases

> History: `P-1` … `P-7` built the original sections; `P-8` added the Footer and button hover effects.

### Phase 0 — Docs & workflow (`P-9`, ~½ day)

`CLAUDE.md`, this plan, `architecture.md`, `design-system.md`, `content-guide.md`, feature-doc templates, a feature folder per phase. No app code changes.

### Phase 1 — Foundation (`P-10`, ~2 days)

- Migrate to Next.js App Router with the modular structure (`content/`, `sections/`, `components/ui/`, `config/`).
- Design tokens (Tailwind v4 `@theme`), fonts (Geist, Instrument Serif, Geist Mono), dark/light theme.
- UI primitives: Button, Card, Tag, Badge, Section, Container, BentoTile, ThemeToggle.
- Typed content layer seeded from the FS+AI CV.
- Fix existing bugs: `isMobile` layout, dead nav links/buttons, 940 KB profile photo, lint errors.
- SEO baseline (metadata, favicon, sitemap, robots). First Vercel deploy.

### Phase 2 — Core sections (`P-11`, ~2–3 days)

Hero, About (bento), Experience timeline, Skills (grouped chips), Education (B.Tech only), Contact (copy-email, socials, working form via Resend server route), Footer.

### Phase 3 — Work & case studies (`P-12`, ~3 days)

Work section with 4 cards + MDX case-study pages at `/work/[slug]`:
Omnisync (with animated MCP + OAuth 2.1 / PKCE flow diagram, RAG assistant, Redis, WebSockets), WaahBooks, Cooler Master, hireloop.

### Phase 4 — Polish & launch (`P-13`, ~2 days)

Motion system (reduced-motion safe), scroll-spy nav, card spotlight, ⌘K command palette, role switch (Full-Stack · Backend+AI · Full-Stack+AI → matching CV), accessibility pass, Lighthouse ≥ 95, OG images, analytics, 404. Off-repo: GitHub READMEs, archive practice repos, rename repo, sync LinkedIn.

## Inputs needed from Hemant

| Phase | Input                                                                                                        |
| ----- | ------------------------------------------------------------------------------------------------------------ |
| 1     | Updated profile photo (optional; current one is used otherwise)                                              |
| 2     | Which CV(s) to offer for download; phone number removed from the PDFs if they go public                      |
| 3     | Screenshots in `public/work/<slug>/`, live links, any client-naming restrictions; hireloop live URL (if any) |

## Known content inconsistencies to resolve

- Experience: LinkedIn says 2.5+ years, CVs say 3. Use **3**.
- Croxaint start: Oct 2022 (CV) vs Nov 2022 (LinkedIn).
- Name capitalisation: "Hemant kaushik" on LinkedIn and old site title.
- FS+AI CV says "15–20 users each" vs "150–200 users" elsewhere. Pick one phrasing.
