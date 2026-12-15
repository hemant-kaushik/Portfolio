# P-10 — Keep in mind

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

| Date       | Decision                                                                                    | Why                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 2026-12-15 | Content seeded from the FS+AI CV now (not in P-11)                                          | Old copy was out of date ("1+ years"); re-typing it into the new layer would be thrown away |
| 2026-12-15 | Soft-skills grid, 10th/12th and the old About boxes dropped now                             | Planned for P-11 anyway; avoids porting content that is being removed                       |
| 2026-12-15 | Contact form removed until P-11; Contact shows email + socials                              | The old form never sent anything; P-11 adds the Resend route                                |
| 2026-12-15 | Section headings/copy live in `src/content/sections.ts`                                     | Keeps `src/sections/` free of hardcoded copy                                                |
| 2026-12-15 | GPA left off the site                                                                       | Not a selling point; still on the CV                                                        |
| 2026-12-15 | Croxaint dates use the CV (Oct 2022); users "150–200"                                       | Resolves inconsistencies listed in plan.md                                                  |
| 2026-12-15 | Smooth scroll via CSS + `scroll-padding-top`; `react-scroll` and `react-router-dom` removed | Fewer dependencies, respects reduced motion                                                 |
| 2026-12-15 | Current profile image is an illustrated avatar                                              | A real photo is recommended before launch                                                   |
