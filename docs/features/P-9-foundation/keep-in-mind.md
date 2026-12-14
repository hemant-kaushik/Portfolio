# P-9 — Keep in mind

## Must not break
- All existing content (About, Experience, Education, Skills, Contact) must still appear after migration.

## Constraints
- No `isMobile` / `window.innerWidth` for layout.
- Remove `react.svg`, `vite.svg`, Vite config, `App.css` once unused.
- Move `prettier` to devDependencies.
- Theme toggle must not cause a flash of the wrong theme.

## Edge cases
- Anchor scroll offset under the fixed navbar (`scroll-margin-top`).
- Fonts: avoid layout shift (`next/font` with `display: swap`).

## Decisions log
| Date | Decision | Why |
|---|---|---|
| | | |
