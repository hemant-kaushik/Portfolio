# P-12 — Work & case studies

**Phase:** 3 · **Branch:** `P-12` · **Status:** 🟡 in progress

## Goal

Show the work that gets interviews: project cards on the homepage and an MDX case-study page per project.

## Scope

**In scope**

- MDX pipeline + typed frontmatter
- Work section (cards generated from `src/content/work/*.mdx`)
- `/work/[slug]` pages with prev/next navigation
- Case studies: **Omnisync** (incl. animated MCP + OAuth 2.1 / PKCE flow diagram, RAG assistant, Redis, WebSockets), **WaahBooks**, **Cooler Master**, **hireloop**
- Image handling via `next/image`
- "How to add a project" verified in `docs/content-guide.md`

**Out of scope**

- Other side projects (only hireloop for now)

## Tasks

- [x] MDX setup (`@next/mdx`) + typed `meta` export, validated at build
- [x] Work section: Spotlight-Terminal list + detail panel (hover/focus), cards on mobile
- [x] Case-study layout: header, metrics, body, prev/next
- [x] `SequenceDiagram` component (data-driven; MCP + OAuth 2.1 flow and RAG flow are just data)
- [x] Projects in the ⌘K palette
- [x] "View my work" CTA points to `#work`
- [x] Omnisync MDX
- [x] WaahBooks MDX
- [x] Cooler Master MDX
- [x] hireloop MDX (from repo README)
- [x] Per-page metadata

## Acceptance criteria

- [x] lint + build pass; all `/work/*` pages statically generated
- [x] Adding a dummy `.mdx` creates a card + page with no component edits (a file missing fields fails the build with a clear message)
- [x] Diagram readable on mobile (numbered list) and respects reduced motion (no Play button, steps still clickable)
- [x] Only approved client links / screenshots used (none yet: no client links or screenshots published)

## Inputs needed

- Screenshots in `public/work/<slug>/`
- Live links; any client-naming restrictions
- hireloop live URL (if any)
