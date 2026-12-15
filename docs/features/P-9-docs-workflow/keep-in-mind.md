# P-9 — Keep in mind

## Must not break

- The current Vite site must build and run exactly as before.

## Constraints

- Do not commit the unrelated `package-lock.json` change sitting in the working tree.
- `architecture.md`, `design-system.md`, `content-guide.md` describe the **target** (post-Phase 1) state; say so at the top of each.

## Decisions log

| Date       | Decision                                                                           | Why                                              |
| ---------- | ---------------------------------------------------------------------------------- | ------------------------------------------------ |
| 2026-12-15 | Branch numbering: P-8 was already used (Footer), so Phase 0 = P-9 … Phase 4 = P-13 | Continues the existing branch history            |
| 2026-12-15 | Feature docs named `feature.md` + `keep-in-mind.md`                                | One plan + one checklist of watch-outs per phase |
| 2026-12-15 | No AI chat; Vercel subdomain; hireloop only side project                           | Hemant's decisions                               |
