# Architecture

> Implemented in Phase 1 (`P-10`). Items marked _(later)_ arrive in later phases.

## Principles

1. **Content is data.** All copy, links, dates and project metadata live in `src/content/`. Components only render.
2. **Sections are modules.** Each section is self-contained and registered in one config file.
3. **Primitives over one-offs.** Sections compose `components/ui/` primitives; styling comes from design tokens.
4. **Static by default.** Every page is statically rendered; the only server code is the contact form route.

## Folder structure

```
src/
  app/
    layout.tsx              # fonts, providers, metadata, navbar + footer
    providers.tsx           # next-themes + MotionConfig (reduced motion)
    icon.svg                # favicon
    page.tsx                # renders sections from config/sections.ts
    work/[slug]/page.tsx    # MDX case-study pages (later: P-12)
    api/contact/route.ts    # contact form → Resend (validation, honeypot, rate limit)
    sitemap.ts, robots.ts   # not-found.tsx later (P-13)
  content/
    profile.ts              # name, headline, bio, location, socials, resume links
    experience.ts
    skills.ts
    education.ts
    sections.ts             # section headings + short copy
    work/                   # (later: P-12)
      omnisync.mdx          # frontmatter + case-study body
      wahbooks.mdx
      cooler-master.mdx
      hireloop.mdx
    types.ts                # shared content types
  sections/
    Hero.tsx  About.tsx  Experience.tsx  Skills.tsx  Education.tsx  Contact.tsx  (Work.tsx later)
    contact/ContactForm.tsx # client form used by Contact
    index.ts                # id → component map
  components/
    ui/                     # Button, Card, Tag, Badge, Section, Container, BentoTile/BentoGrid, Reveal, ThemeToggle
    layout/                 # Navbar, Footer, SocialIcon
    diagrams/               # e.g. McpOAuthFlow.tsx (later: P-12)
  config/
    site.ts                 # site URL, title template, OG defaults
    sections.ts             # ordered list of enabled sections
  lib/                      # cn(), Emphasis (**metric** highlighting), contact validation; mdx loader later
  assets/                   # profile.webp
  styles/
    globals.css             # Tailwind import + @theme tokens
public/
  work/<slug>/              # project screenshots
  resume/                   # Hemant-Kaushik-CV.pdf (FS+AI, no phone)
```

## Section registry

```ts
// src/config/sections.ts — metadata only (safe to import from client components)
export const sections = [
  { id: 'hero', label: 'Home', enabled: true, inNav: false },
  { id: 'about', label: 'About', enabled: true, inNav: true },
  // reorder or toggle here
];
```

`src/sections/index.ts` maps each `id` to its component; `app/page.tsx` renders the enabled ones in order. Keeping the components out of the config stops the client-side Navbar from pulling every section into its bundle.

`id` doubles as the anchor (`#about`) used by the navbar, footer and (later) the ⌘K palette.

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
- Contact form: client form → `POST /api/contact` → Resend REST API → Hemant's inbox. Shared validation in `lib/contact.ts`, hidden honeypot field, 5 messages / 10 min per IP. Env vars are listed in `.env.example`.
