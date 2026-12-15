# Design System

> Direction: **Spotlight Terminal**. Dark-first developer aesthetic: a grid that lights up under the cursor, a ⌘K command palette, terminal-style cards, mono labels. One accent colour per theme. Restrained motion.
> Themes: **Indigo Night** (dark, default) and **Paper** (light).
> Tokens live in `src/styles/globals.css` (CSS variables + Tailwind v4 `@theme inline`). Use them as `bg-bg`, `bg-surface`, `border-border`, `text-fg`, `text-soft`, `text-muted`, `text-accent`, `font-display`, `font-mono`.

## Colour tokens

| Token           | Dark · Indigo Night       | Light · Paper       | Use                                            |
| --------------- | ------------------------- | ------------------- | ---------------------------------------------- |
| `bg`            | `#0B0D17`                 | `#F7F6F2`           | page background                                |
| `surface`       | `#131628`                 | `#FFFFFF`           | cards, terminal windows, palette               |
| `border`        | `rgb(255 255 255 / 0.08)` | `rgb(0 0 0 / 0.08)` | 1px borders (preferred over shadows)           |
| `border-strong` | `rgb(255 255 255 / 0.16)` | `rgb(0 0 0 / 0.16)` | hover borders, inputs                          |
| `fg`            | `#ECEBFA`                 | `#16171B`           | headings, primary text                         |
| `soft`          | `#B0B3CC`                 | `#4B4F58`           | body paragraphs                                |
| `muted`         | `#8A8DA8`                 | `#62666F`           | labels, dates, secondary text                  |
| `accent`        | `#9D8CFF`                 | `#2F5BFF`           | one accent: CTAs, prompts, metrics, focus ring |
| `accent-fg`     | `#0B0D17`                 | `#FFFFFF`           | text on accent                                 |
| `danger`        | `#F87171`                 | `#B91C1C`           | form errors only                               |

Rules: one accent only; no gradients on text; contrast ≥ 4.5:1 for body text in both themes. Tints of the accent use `color-mix(in oklab, var(--accent) N%, transparent)`.

## Typography

| Role    | Font            | Notes                                                            |
| ------- | --------------- | ---------------------------------------------------------------- |
| Display | Inter Tight 600 | hero name, section titles; tight tracking (`tracking-tight`)     |
| Body    | Inter Tight 400 | everything else                                                  |
| Mono    | JetBrains Mono  | prompts, eyebrows (`// 01 · about`), dates, tags, terminal cards |

Scale (rem): 0.75 · 0.875 · 1 · 1.125 · 1.5 · 2.75 · 5 (hero name, fluid).

## Layout & spacing

- Content max-width ~ `72rem`; gutters `1.5rem` mobile / `2rem` desktop.
- 4px spacing scale; sections spaced `py-24` desktop / `py-16` mobile.
- Radius: `0.75rem` cards and buttons, `0.375rem` tags, `9999px` badges.
- Bento grid: 12-col desktop, 6-col tablet, 2-col mobile.
- Sections are separated by a 1px `border-t`.

## Components (primitives)

| Component             | Variants                                                                                            |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| Button                | `primary` (accent), `secondary` (border), `ghost`; sizes `sm`/`md`; renders `<a>` when given `href` |
| Card                  | default, interactive (hover border)                                                                 |
| TerminalWindow        | card with traffic-light title bar and a mono body                                                   |
| Tag                   | mono, small, bordered                                                                               |
| Badge                 | status dot (e.g. "Open to opportunities")                                                           |
| Section               | `id`, eyebrow, title, children                                                                      |
| Container             | width + gutters                                                                                     |
| BentoTile / BentoGrid | `size`: `sm` (3/12), `md` (4/12), `lg` (8/12), `full`; 6 cols on tablet, 1 on mobile                |
| Reveal                | fade + 12px rise on first view; wrap any block                                                      |
| SkillTag              | Tag with a brand icon looked up by skill name (`SkillTag.tsx`); unknown names render text only      |
| CopyButton            | copies a value, shows a confirmation, falls back to a link                                          |
| LocalTime             | live time in a time zone, client-only                                                               |

| ThemeToggle | dark ↔ light |
| Spotlight (`components/layout`) | page-wide grid + glow that follow the pointer via CSS variables `--spot-x/--spot-y` |
| CommandPalette (`components/layout`) | ⌘K / Ctrl+K `<dialog>`: filter, arrow keys, Enter, Esc |

Background utilities (`globals.css`): `bg-spotlight-grid` (grid lines masked to a circle at the cursor) and `bg-spotlight-glow` (soft accent glow at the cursor).

## Motion

- Framer Motion; durations 150–400 ms; ease-out.
- Reveal on scroll: fade + 8–16px translate, staggered children.
- All motion disabled or reduced under `prefers-reduced-motion`.
- No auto-playing loops except the status-badge pulse and the terminal caret blink (both off under reduced motion).
- The spotlight follows the pointer only on `pointer: fine` devices and without reduced motion; otherwise it rests at a fixed spot.

## Accessibility

- Visible focus ring (accent, 2px offset) on every interactive element.
- Semantic landmarks: `header`, `nav`, `main`, `section[aria-labelledby]`, `footer`.
- Images have meaningful `alt`; decorative ones use `alt=""`.
