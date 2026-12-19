# Editorial brief generator

`npm run seo:brief -- <opportunity-id> <type>` creates a non-public Markdown editorial brief under `data/seo-planning/briefs/`. It reads an existing master record from `opportunities.json` and the saved local sitemap inventory, validates their references, and produces a checklist tailored to the selected page type. It does **not** create finished page content, translations, routes, metadata, schema, sitemap entries, approval status or publications.

Supported types: `service`, `sub-service`, `location`, `service-location`, `problem`, `solution`, `property`, `commercial`, `pricing`, `comparison`, `material`, `blog`, `guide`, `faq`, `case-study`, `maintenance`.

Example:

```sh
npm run seo:brief -- bathroom-leakage-triage problem
```

A stable existing opportunity ID is required. The command refuses unknown IDs, invalid page types and invalid planning data. It creates output exclusively and **will not overwrite** an existing brief. If a brief needs changes, edit it explicitly and retain review history according to the future editorial process; do not delete or overwrite content to force regeneration. No automatic relation to the `contentRef` field is created.

Four initial briefs reference existing drafts for condo bathroom renovation, house renovation cost, grout comparison and gate-hinge assessment. The draft articles are separate files under `data/seo-planning/drafts/`; the briefs do not replace them. Placeholder checklist text is not factual website copy.

Before treating an idea as a page, independently research intent and overlap, verify business capabilities and sources, establish a unique contribution, and obtain technical and professional English, Malay and Chinese reviews. A brief by itself never meets the 85-point and critical-check publication gate.

Tests: `npm run test:seo-brief` checks all 16 types, ID/path validation, unknown records and non-overwriting behaviour.
