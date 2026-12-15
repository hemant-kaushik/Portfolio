# P-11 — Core sections

**Phase:** 2 · **Branch:** `P-11` · **Status:** ⬜ not started

## Goal
Redesign the homepage sections in the new design system with real, rewritten content.

## Scope
**In scope**
- Hero: name, "Full-Stack + AI Engineer", pitch, open-to-work badge, location + local time, Resume / Contact / GitHub CTAs
- About: bento grid (bio, 3 yrs, 10 orgs in production, AI stack, currently learning, photo)
- Experience: timeline; Repozitory with nested Omnisync / Cooler Master / WahBooks; Croxaint
- Skills: grouped chips (AI, Backend, Frontend, Data, Tools); remove soft-skills grid
- Education: B.Tech only
- Contact: CTA, copy-email with toast, socials, form → `POST /api/contact` (Resend)
- Navbar + Footer redesign

**Out of scope**
- Work section and case studies (P-12)

## Tasks
- [ ] Rewrite copy in `src/content/*`
- [ ] Hero
- [ ] About bento
- [ ] Experience
- [ ] Skills
- [ ] Education
- [ ] Contact + API route + validation + rate limit
- [ ] Navbar, Footer
- [ ] Resume PDF(s) in `public/resume/`

## Acceptance criteria
- [ ] lint + build pass
- [ ] Contact form delivers an email end-to-end on the Vercel preview
- [ ] No phone number anywhere on the site or in published PDFs
- [ ] Layout checked at 375px, 768px, 1280px in both themes

## Inputs needed
- Which CV(s) to publish (phone removed)
- Resend API key added to Vercel env vars
