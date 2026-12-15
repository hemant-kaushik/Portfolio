# Design System

> Direction: dark-first, editorial, bento layouts. Restrained motion. One accent colour.
> Tokens live in `src/styles/globals.css` (CSS variables + Tailwind v4 `@theme inline`). Use them as `bg-bg`, `bg-surface`, `border-border`, `text-fg`, `text-muted`, `text-accent`, `font-display`, `font-mono`.

## Colour tokens

| Token | Dark | Light | Use |
|---|---|---|---|
| `bg` | `#0A0A0B` | `#FAFAF9` | page background |
| `surface` | `#141416` | `#FFFFFF` | cards, tiles |
| `border` | `rgb(255 255 255 / 0.08)` | `rgb(0 0 0 / 0.08)` | 1px borders (preferred over shadows) |
| `fg` | `#EDEDED` | `#111113` | primary text |
| `muted` | `#8A8A8F` | `#5F5F66` | secondary text |
| `accent` | `#C8F542` | `#4D7C0F` | one accent: CTAs, highlights, active nav |

Rules: one accent only; no gradients on text; contrast ≥ 4.5:1 for body text in both themes.

## Typography

| Role | Font | Notes |
|---|---|---|
| Display | Instrument Serif | hero name, section titles |
| Body | Geist Sans | everything else |
| Mono | Geist Mono | labels, dates, tags, eyebrow text |

Scale (rem): 0.75 · 0.875 · 1 · 1.125 · 1.5 · 2 · 3 · 4.5 (hero, fluid with `clamp`).

## Layout & spacing

- Content max-width ~ `72rem`; gutters `1.5rem` mobile / `2rem` desktop.
- 4px spacing scale; sections spaced `py-24` desktop / `py-16` mobile.
- Radius: `0.75rem` cards, `9999px` chips/badges.
- Bento grid: 12-col desktop, 6-col tablet, 1-col mobile.

## Components (primitives)

| Component | Variants |
|---|---|
| Button | `primary` (accent), `secondary` (border), `ghost`; sizes `sm`/`md`; renders `<a>` when given `href` |
| Card | default, interactive (hover lift + spotlight) |
| Tag | mono, small, bordered |
| Badge | status dot (e.g. "Open to opportunities") |
| Section | `id`, eyebrow, title, children |
| Container | width + gutters |
| BentoTile / BentoGrid | `size`: `sm` (3/12), `md` (4/12), `lg` (8/12), `full`; 6 cols on tablet, 1 on mobile |
| Reveal | fade + 12px rise on first view; wrap any block |
| ThemeToggle | dark ↔ light |

## Motion

- Framer Motion; durations 150–400 ms; ease-out.
- Reveal on scroll: fade + 8–16px translate, staggered children.
- All motion disabled or reduced under `prefers-reduced-motion`.
- No auto-playing loops except the status-badge pulse.

## Accessibility

- Visible focus ring (accent, 2px offset) on every interactive element.
- Semantic landmarks: `header`, `nav`, `main`, `section[aria-labelledby]`, `footer`.
- Images have meaningful `alt`; decorative ones use `alt=""`.
