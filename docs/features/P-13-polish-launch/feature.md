# P-13 — Polish & launch

**Phase:** 4 · **Branch:** `P-13` · **Status:** ⬜ not started

## Goal

Add the signature interactions, hit quality targets, and launch.

## Scope

**In scope**

- Motion system (staggered reveals, reduced-motion safe), smooth scroll, scroll-spy nav, card spotlight
- ⌘K command palette (sections, projects, copy email, download CV, toggle theme)
- Role switch: Full-Stack · Backend+AI · Full-Stack+AI → reorders highlights, serves matching CV
- Accessibility pass, Lighthouse ≥ 95 (all categories)
- OG images per page, analytics (Vercel Analytics), 404 page
- Off-repo checklist: GitHub READMEs (hireloop etc.), archive practice repos, rename repo, LinkedIn sync

**Out of scope**

- AI chat (decided against)

## Tasks

- [ ] Motion + smooth scroll + scroll-spy
- [ ] Spotlight cards
- [ ] ⌘K palette (keyboard + mobile trigger)
- [ ] Role switch
- [ ] A11y audit fixes
- [ ] Performance fixes
- [ ] OG images, analytics, 404
- [ ] Off-repo checklist

## Acceptance criteria

- [ ] lint + build pass
- [ ] Lighthouse ≥ 95 performance/accessibility/best-practices/SEO on mobile
- [ ] Full keyboard navigation incl. palette
- [ ] Role switch state is shareable via URL (`?role=…`)
- [ ] Production URL shared in README and GitHub profile

## Inputs needed

- Confirmation of the three CV PDFs for the role switch
