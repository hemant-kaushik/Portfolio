# CLAUDE.md

Personal portfolio of **Hemant Kaushik — Full-Stack + AI Engineer**.
Source of truth for scope and status: [`docs/plan.md`](docs/plan.md). Read it before starting any work.

## Stack

Next.js 16 (App Router, Turbopack) + React 19 + TypeScript + Tailwind v4 + Framer Motion + next-themes, deployed on Vercel at https://hemant-kaushik.vercel.app (no custom domain; `main` deploys to production, other branches get preview URLs). MDX arrives in Phase 3.

## Commands

```bash
npm run dev      # local dev server (http://localhost:3000)
npm run build    # type-check + production build
npm run start    # serve the production build
npm run format   # Prettier — must pass before a phase is done
npm run lint     # ESLint — must pass with 0 errors before a phase is done
```

## Workflow — docs first, every phase

1. Branch from `main` as `P-<n>` (see the branch for each phase in `docs/plan.md`). Fixes: `P-<n>-fix-<m>`.
2. **Before writing code**, create `docs/features/P-<n>-<slug>/feature.md` and `keep-in-mind.md` from the templates in `docs/features/_template/`.
3. Implement; tick the task checklist in `feature.md` as you go.
4. Update the phase status in `docs/plan.md`.
5. `npm run lint && npm run build` must pass, and every acceptance criterion in `feature.md` is met.

Never commit or push unless the user asks. Never commit `package-lock.json` changes unrelated to the current phase.

## Architecture rules

See [`docs/architecture.md`](docs/architecture.md) for detail.

- **Content lives only in `src/content/`** as typed data. Section components never hardcode copy, links, or dates.
- **Sections are self-contained** in `src/sections/` and registered in `src/config/sections.ts` (order + on/off).
- **Reusable UI lives in `src/components/ui/`.** Build on these primitives; don't restyle raw elements per section.
- **Projects / case studies** are MDX files in `src/content/work/` with images in `public/work/<slug>/`. Adding a project must need no component changes.
- **Responsive via Tailwind breakpoints only.** No `isMobile` state, no `window.innerWidth` checks for layout.
- **Styling uses design tokens** from [`docs/design-system.md`](docs/design-system.md). No arbitrary hex colours or `px-[110px]`-style magic values.
- Every animation must respect `prefers-reduced-motion`.
- Interactive elements are real `<button>` / `<a>` elements with accessible names and visible focus styles.

## Content & privacy rules

- Positioning headline: **"Full-Stack + AI Engineer"**.
- Source material: Hemant's CVs (FS, BE+AI, FS+AI), LinkedIn export, GitHub `hemant-kaushik`. Use the FS+AI CV as the default voice.
- **Do not publish the phone number** on the site.
- Client projects (Omnisync, WaahBooks, Cooler Master): only use links/screenshots Hemant has provided; diagrams are always fine.
- Only claim metrics that appear in the CVs (e.g. 10 orgs / 150–200 users, ~60% fewer manual tracking errors). Don't invent numbers.
- Side projects: only **hireloop** for now.

## Code style

- Prettier config in `.prettierrc` (single quotes, 2 spaces, semicolons, trailing commas es5).
- TypeScript strict; no `any`.
- Named exports for components; one component per file.
