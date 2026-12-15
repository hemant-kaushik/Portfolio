# Content Guide

> How to change what the site says without touching components.

## Edit profile, bio, links

`src/content/profile.ts` — name, headline, short pitch, bio, location, email, GitHub, LinkedIn, resume files.

## Edit section headings

`src/content/sections.ts` — eyebrow, title and short copy for each section, plus the hero button labels.

## Edit experience / skills / education

- `src/content/experience.ts` — roles; Repozitory has nested projects (Omnisync, Cooler Master, WahBooks).
- `src/content/skills.ts` — grouped: AI, Backend, Frontend, Data, Tools.
- `src/content/education.ts` — B.Tech only.

## Add a project (case study)

1. Create `src/content/work/<slug>.mdx` with the frontmatter shown in [`architecture.md`](architecture.md#work--case-studies).
2. Put images in `public/work/<slug>/` — prefer `.webp`, max 1600px wide, `cover.webp` for the card.
3. Write the body using this outline:
   - **Problem** — who it's for and what was broken
   - **My role** — what you owned
   - **Architecture** — diagram + short explanation
   - **Highlights** — 3–5 technical decisions
   - **Results** — real metrics only
   - **Stack**
4. Set `order` and `featured`. No component changes are needed.

## Swap / add a resume

The site serves `public/resume/Hemant-Kaushik-CV.pdf` (set in `profile.resume`). To update it, replace that file with a new export **with the phone number removed**, keeping the file name.

## Highlight a metric

Wrap it in double asterisks in `experience.ts`, e.g. `reducing errors by **~60%**`. It renders in the accent colour.

## Reorder or hide a section

Edit `src/config/sections.ts`.

## Writing rules

- Lead with outcomes, then tech.
- Only metrics from the CVs; no invented numbers.
- Client work: only links/screenshots Hemant has approved.
- Sentence case for headings. No emoji in body copy.
