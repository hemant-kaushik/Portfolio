# P-12 — Keep in mind

## Must not break

- Homepage section order/anchors; Work section slots into `config/sections.ts`.

## Constraints

- Client screenshots: blur/redact customer names, amounts, GST numbers before committing.
- Diagrams are always allowed; prefer them where screenshots are sensitive.
- Images: `.webp`, ≤ 1600px wide, meaningful `alt`.

## Edge cases

- Project without live link or screenshots → card still renders (diagram/placeholder cover).

## Decisions log

| Date       | Decision                                                                                                                            | Why                                                                                             |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 2026-12-15 | `@next/mdx` with `export const meta` instead of YAML frontmatter                                                                    | Typed in TS, no gray-matter/remote compiler; one source of truth per project                    |
| 2026-12-15 | 4 case studies (Omnisync, WaahBooks, Cooler Master, hireloop); MCP server and RAG assistant are sections + diagrams inside Omnisync | Matches the plan; they are parts of Omnisync, not separate products                             |
| 2026-12-15 | Ship without client links/screenshots; covers are diagrams/typographic                                                              | Hemant hasn't sent approved assets yet; drop files in `public/work/<slug>/` + set `cover` later |
| 2026-12-15 | hireloop content taken from its public README and package.json                                                                      | Only verifiable facts; no usage numbers claimed                                                 |
| 2026-12-15 | Renamed WahBooks → **WaahBooks** everywhere (slug `/work/waahbooks`)                                                                | The product's logo and domain (waahbooks.com) use WaahBooks; the CV spelling was wrong          |
