# Architecture

> Target architecture, implemented in Phase 1 (`P-9`). Until then the repo is still the Vite SPA.

## Principles

1. **Content is data.** All copy, links, dates and project metadata live in `src/content/`. Components only render.
2. **Sections are modules.** Each section is self-contained and registered in one config file.
3. **Primitives over one-offs.** Sections compose `components/ui/` primitives; styling comes from design tokens.
4. **Static by default.** Every page is statically rendered; the only server code is the contact form route.

## Folder structure

```
src/
  app/
    layout.tsx              # fonts, theme provider, metadata
    page.tsx                # renders sections from config/sections.ts
    work/[slug]/page.tsx    # MDX case-study pages
    api/contact/route.ts    # contact form → Resend
    sitemap.ts, robots.ts, not-found.tsx
  content/
    profile.ts              # name, headline, bio, location, socials, resume links
    experience.ts
    skills.ts
    education.ts
    work/
      omnisync.mdx          # frontmatter + case-study body
      wahbooks.mdx
      cooler-master.mdx
      hireloop.mdx
    types.ts                # shared content types
  sections/
    Hero.tsx  About.tsx  Work.tsx  Experience.tsx  Skills.tsx  Education.tsx  Contact.tsx
  components/
    ui/                     # Button, Card, Tag, Badge, Section, Container, BentoTile, ThemeToggle …
    layout/                 # Navbar, Footer
    diagrams/               # e.g. McpOAuthFlow.tsx
  config/
    site.ts                 # site URL, title template, OG defaults
    sections.ts             # ordered list of enabled sections
  lib/                      # helpers (mdx loader, cn(), etc.)
  styles/
    globals.css             # Tailwind import + @theme tokens
public/
  work/<slug>/              # project screenshots
  resume/                   # CV PDFs
```

## Section registry

```ts
// src/config/sections.ts
export const sections = [
  { id: 'hero', component: Hero, enabled: true },
  { id: 'about', component: About, enabled: true },
  { id: 'work', component: Work, enabled: true },
  // reorder or toggle here — no other file changes
];
```

`id` doubles as the anchor (`#about`) used by the navbar and ⌘K palette.

## Work / case studies

Each `content/work/<slug>.mdx` has typed frontmatter:

```yaml
title: Omnisync
summary: AI-enabled ERP for steel manufacturing
role: Full-stack engineer
period: 2024 – Present
tags: [React, TypeScript, PostgreSQL, Redis, MCP]
links: { live: '', github: '' }
cover: /work/omnisync/cover.webp
order: 1
featured: true
client: true
```

The Work section and `/work/[slug]` routes are generated from these files.

## Rendering & data flow

- Content is imported at build time; no CMS, no runtime fetching.
- Theme: class-based dark/light, persisted in `localStorage`, no flash on load.
- Contact form: client form → `POST /api/contact` → Resend → Hemant's inbox. Validates input and rate-limits.
