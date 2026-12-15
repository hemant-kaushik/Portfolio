# P-11 — Keep in mind

## Must not break

- Section anchors used by the navbar (`#about`, `#experience`, …).

## Constraints

- Metrics only from CVs: 3 yrs, 10 orgs / 150–200 users, ~60% fewer manual tracking errors, ~20% engagement (intern).
- Resolve inconsistencies listed in `docs/plan.md` before publishing copy.
- Contact API: validate server-side, honeypot field, basic rate limit, never expose the Resend key to the client.

## Edge cases

- Clipboard API unavailable → fall back to `mailto:`.
- Local-time widget: render on client to avoid hydration mismatch.
- Spotlight: no pointer on touch devices, so show a static glow; never re-render React on mouse move (update CSS variables directly).
- Command palette: native `<dialog>` for focus trap and Esc; restore focus to the trigger on close; ⌘K must not fire while typing in the contact form.

## Decisions log

| Date       | Decision                                                                                      | Why                                                                                                           |
| ---------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 2026-12-15 | Published CV = FS+AI CV with the phone line rewritten (email · LinkedIn · GitHub · Portfolio) | Phone must not be public; original PDF in ~/Downloads untouched                                               |
| 2026-12-15 | Fixed the CV's LinkedIn/GitHub links (they pointed to linkedin.com / github.com homepages)    | Recruiters clicking them landed nowhere                                                                       |
| 2026-12-15 | Photo moved from hero into the About bento; hero is typographic with grid + glow background   | Modern look, name/headline get full focus                                                                     |
| 2026-12-15 | Metrics marked with `**…**` in content and rendered in the accent colour (`lib/emphasis.tsx`) | Keeps content as plain strings, no JSX in `src/content`                                                       |
| 2026-12-15 | Project cards are not collapsible on mobile                                                   | Only Omnisync is long; collapsing hid the strongest content                                                   |
| 2026-12-15 | Email via Resend REST API with `fetch` (no SDK) and `onboarding@resend.dev` sender            | No custom domain, so the test sender is the only option; it delivers only to the Resend account owner's email |
| 2026-12-15 | Rate limit is in-memory per serverless instance                                               | Good enough for a portfolio; upgrade to Upstash if abused                                                     |
| 2026-12-15 | Redesign to "Spotlight Terminal" with Indigo Night (dark) + Paper (light)                     | Chosen by Hemant from the design canvas over Bento Tilt; terminal look fits the backend/AI positioning        |
| 2026-12-15 | Display type moves from Instrument Serif to Inter Tight; mono to JetBrains Mono               | Matches the chosen design; serif clashed with the terminal style                                              |
| 2026-12-15 | Photo dropped from About; small avatar kept in the About terminal card                        | The design is typographic; the avatar keeps a human touch                                                     |
