# Content Guide

> How to change what the site says without touching components.

## Edit profile, bio, links

`src/content/profile.ts` — name, headline, short pitch, bio, location, email, GitHub, LinkedIn, resume files.

## Edit section headings

`src/content/sections.ts` — eyebrow, title and short copy for each section, plus the hero button labels.

## Edit experience / skills / education

- `src/content/experience.ts` — roles; Repozitory has nested projects (Omnisync, Cooler Master, WaahBooks).
- `src/content/skills.ts` — grouped: AI, Backend, Frontend, Data, Tools.
- `src/content/education.ts` — B.Tech only.

## Add a project (case study)

1. Copy an existing file in `src/content/work/` to `src/content/work/<slug>.mdx` (the file name becomes the URL `/work/<slug>`).
2. Edit `export const meta` at the top (fields are explained in [`architecture.md`](architecture.md#work--case-studies)). `order` sets the position. If a field is missing, `npm run build` fails and names it.
3. Put images in `public/work/<slug>/` (`.webp`, max 1600px wide, client data blurred) and set `cover: { src: '/work/<slug>/dashboard.webp', alt: '…', width, height }` (the file's pixel size). Use them in the body with `![alt](/work/<slug>/file.webp)`.
4. Write the body in Markdown using this outline:
   - **Overview**: what it is, who it's for, your role
   - **What it does / what I built**
   - **Architecture**: a `<SequenceDiagram>` (see `omnisync.mdx`) + short explanation
   - **Results**: real metrics only
5. That's it: the Work list, the case-study page, prev/next links, the sitemap and the ⌘K palette pick it up. No component changes.

To draft a project without publishing it, start the file name with `_` (e.g. `_draft.mdx`).

## Swap / add a resume

The site serves `public/resume/Hemant-Kaushik-Resume.pdf` (set in `profile.resume`). To update it, replace that file with a new export **with the phone number removed**, keeping the file name.

## Highlight a metric

Wrap it in double asterisks in `experience.ts`, e.g. `reducing errors by **~60%**`. It renders in the accent colour.

## Reorder or hide a section

Edit `src/config/sections.ts`.

## Writing rules

- Lead with outcomes, then tech.
- Only metrics from the CVs; no invented numbers.
- Client work: only links/screenshots Hemant has approved.
- Sentence case for headings. No emoji in body copy.
