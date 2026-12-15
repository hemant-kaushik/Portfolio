# P-11 — Core sections

**Phase:** 2 · **Branch:** `P-11` · **Status:** 🟡 in progress

## Goal

Redesign the homepage sections in the new design system with real, rewritten content.

## Scope

**In scope**

- Hero: name, "Full-Stack + AI Engineer", pitch, open-to-work badge, location + local time, Resume / Contact / GitHub CTAs
- About: bento grid (bio, 3 yrs, 10 orgs in production, AI stack, currently learning, photo)
- Experience: timeline; Repozitory with nested Omnisync / Cooler Master / WaahBooks; Croxaint
- Skills: grouped chips (AI, Backend, Frontend, Data, Tools); remove soft-skills grid
- Education: B.Tech only
- Contact: CTA, copy-email with toast, socials, form → `POST /api/contact` (Resend)
- Navbar + Footer redesign

**Out of scope**

- Work section and case studies (P-12)

## Tasks

- [x] Rewrite copy in `src/content/*`
- [x] Hero
- [x] About bento
- [x] Experience
- [x] Skills
- [x] Education
- [x] Contact + API route + validation + rate limit
- [x] Navbar, Footer
- [x] Resume PDF(s) in `public/resume/`

### Redesign: Spotlight Terminal (chosen 2026-12-15 from the design canvas)

- [x] Tokens: Indigo Night (dark, default) and Paper (light); fonts Inter Tight + JetBrains Mono
- [x] Page-wide cursor spotlight (grid + glow follow the pointer; static on touch and reduced motion)
- [x] ⌘K / Ctrl+K command palette (sections, CV, copy email, socials, theme)
- [x] Navbar: `hk@portfolio:~$` brand, search button, CV, theme toggle
- [x] Hero: `> whoami` caret, terminal card with real highlights, stat cards row
- [x] Sections restyled: numbered `// 0n · name` eyebrows, terminal-style cards (About `--stats`, Experience timeline, Skills `stack.json`, Education, Contact)
- [x] Footer: minimal mono line

## Acceptance criteria

- [x] lint + build pass
- [ ] Contact form delivers an email end-to-end on the Vercel preview
- [x] No phone number anywhere on the site or in published PDFs
- [x] Layout checked at 390px and 1440px in both themes (Playwright screenshots)
- [x] Redesign checked at 390px and 1440px in both themes; palette works by keyboard only (open, filter, arrows, Enter, Esc)
- [x] Body text contrast ≥ 4.5:1 in both themes (lowest: accent on Paper bg, 4.78:1)

## Inputs needed

- ✅ CV: FS+AI (published as `public/resume/Hemant-Kaushik-CV.pdf`, phone removed)
- ✅ `RESEND_API_KEY` added in Vercel
