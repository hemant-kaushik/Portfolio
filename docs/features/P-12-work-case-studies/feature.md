# P-12 — Work & case studies

**Phase:** 3 · **Branch:** `P-12` · **Status:** ⬜ not started

## Goal

Show the work that gets interviews: project cards on the homepage and an MDX case-study page per project.

## Scope

**In scope**

- MDX pipeline + typed frontmatter
- Work section (cards generated from `src/content/work/*.mdx`)
- `/work/[slug]` pages with prev/next navigation
- Case studies: **Omnisync** (incl. animated MCP + OAuth 2.1 / PKCE flow diagram, RAG assistant, Redis, WebSockets), **WahBooks**, **Cooler Master**, **hireloop**
- Image handling via `next/image`
- "How to add a project" verified in `docs/content-guide.md`

**Out of scope**

- Other side projects (only hireloop for now)

## Tasks

- [ ] MDX setup + frontmatter types
- [ ] Work section + cards
- [ ] Case-study layout
- [ ] `McpOAuthFlow` diagram component
- [ ] Omnisync MDX
- [ ] WahBooks MDX
- [ ] Cooler Master MDX
- [ ] hireloop MDX (from repo README)
- [ ] Per-page metadata

## Acceptance criteria

- [ ] lint + build pass; all `/work/*` pages statically generated
- [ ] Adding a dummy `.mdx` creates a card + page with no component edits
- [ ] Diagram readable on mobile and respects reduced motion
- [ ] Only approved client links / screenshots used

## Inputs needed

- Screenshots in `public/work/<slug>/`
- Live links; any client-naming restrictions
- hireloop live URL (if any)
