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

## Decisions log
| Date | Decision | Why |
|---|---|---|
| | | |
