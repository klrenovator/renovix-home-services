# Phase 2 foundation: offline SEO planning workflow

This is an **initial editorial tool**, not a CMS, website page generator, production publication gate, live dashboard or Search Console integration. It does not change routes, sitemaps, canonicals, hreflang or indexing. The existing site continues using its existing registries and checks. Decisions recorded here do not automatically affect the website.

## Release preflight

`npm run seo:release-preflight` reports additional offline blockers across reviews, source-linked intent evidence, related overlap and route reconciliation. It is not a production gate and does not authenticate approvals or verify evidence. See `PUBLICATION_PREFLIGHT.md` for inputs, strict mode, limitations and remaining requirements.

## Run

- `npm run seo:planning` — validate `data/seo-planning/opportunities.json` and print an inventory-only dashboard. A zero indexed count means no record in this planning inventory has recorded indexing evidence; it is not a statement about the website's Google index.
- `node scripts/seo-planning.mjs path/to/other-inventory.json` — validate an alternative JSON array.
- `npm run test:seo-planning` — run the workflow tests.
- `npm run test:seo-route-collisions` — test proposed-path collision and existing-route reconciliation checks. The planning, dashboard, overlap and inventory commands also run these checks against the local sitemap snapshot.
- After `npm run build`, run `npm run seo:existing-inventory` to rebuild `data/seo-planning/existing-pages.json` from the local sitemap and validate planned existing-target links. It checks self and reciprocal hreflang sets, not production HTTP responses, indexing, or translation quality.
- `npm run test:seo-inventory` — test locale grouping and invalid sitemap handling.
- `npm run seo:taxonomy` and `npm run test:seo-taxonomy` — validate the 220-item planning taxonomy and its evidence fields. See `SERVICE_TAXONOMY.md`.
- `npm run seo:problems` and `npm run test:seo-problems` — validate the 51-topic problem backlog and existing related routes. See `PROBLEM_LIBRARY.md`.
- `npm run seo:locations` and `npm run test:seo-locations` — check the 47-name locality reconciliation and evidence fields. See `LOCATION_PLANNING.md`.
- `npm run seo:cost-topics` and `npm run test:seo-cost-topics` — validate 21 cost and seven comparison research topics. See `COST_CONTENT.md`.
- After refreshing the local sitemap inventory, `npm run seo:dashboard` generates the offline `dashboard.html`; `npm run test:seo-dashboard` checks its counters, escaping and validation. See `DASHBOARD.md` for limitations.
- `npm run seo:brief -- <opportunity-id> <type>` creates a non-public, type-specific editorial brief without overwriting files; `npm run test:seo-brief` tests the generator. See `EDITORIAL_BRIEFS.md`.
- `npm run audit:seo-drafts` and `npm run test:seo-drafts` check English draft notices, internal route references and obvious hardcoded RM/MYR amounts. These mechanical checks do not replace professional review.

The file contains 25 **unvalidated intent-mapping examples**, including eight English editorial drafts under `data/seo-planning/drafts/`; none are approved pages. Each points to an existing English target for editorial comparison. Investigate overlap across all existing services, problems and articles, not just the target listed. A real search source, distinct intent/value, owner verification, technical review and professional Malay and Chinese localization remain outstanding. Do not use generated combinations to assert demand or service coverage. The 2,000+ opportunity goal remains future work and cannot be met by relabelling keyword permutations as unique pages.

## Record and review

A record has a stable `id`, category, working title, search intent, source, status, indexing status, evidence/notes, optional `existingTarget`, and `research` fields. Add matrix dimensions such as service, problem, location and property as editorial evidence becomes available, with sources and owner confirmation for commercial claims. Missing search volume, keyword difficulty and competition are `null`; populated metrics need a source and date. Google Search Console impressions must not be represented as market search volume.

Status values are `planned`, `draft`, `in_review`, `approved`, `published`, `needs_improvement`, `excluded`. These are declarations in this file, not live deployment status. An indexed declaration requires a source and observation date and can only refer to a published record. Keep actual GSC evidence separately and report the measurement period.

The quality check requires a named reviewer/date, all ten integer scores within the specified maximums and at least 85/100, all critical checks marked true, evidence of intent and distinct value, and EN/MS/ZH content references, localized metadata, human reviewers/dates, self-canonicals and reciprocal hreflang URL references. The reviewer must independently verify the flags and the linked content; this code cannot assess truth, language quality, duplication, valid links, actual live canonicals or operational qualifications. A passed check is **not permission to deploy**. Protect any future publishing integration with server/build-side checks, source-of-truth reconciliation and tests; do not connect it directly to this file as it stands.

Scores and critical checks are specified in `lib/seo-planning/workflow.mjs`. Localization records contain `path`, `title`, `description`, `h1`, `contentRef`, `reviewer`, `reviewedOn`, `reviewed`, `canonical`, and `hreflang` keys `en`, `ms`, `zh`. Canonicals must be self URLs on the existing apex domain. This offline prototype does not store full content, media, authors, page relationships, project evidence, publication history, performance, source documents or a full master database schema yet. It rejects exact normalized title-and-intent duplicates and flags shared existing targets for manual comparison, but does not detect semantic duplicates or verify source references; these require research and later implementation.

## Route reconciliation safeguards

The offline planning, dashboard and overlap commands reject duplicate proposed locale paths across non-excluded records, including drafts; an excluded record does not reserve a path. Before an `approved` or `published` declaration can pass those commands, it also needs `routePlan.purpose`: `new` or `existing`. A `new` route must not appear in the local sitemap snapshot. An `existing` route must match one entire EN/MS/ZH sitemap group and include `routePlan.evidence`, `routePlan.reviewer` and `routePlan.reviewedOn` (YYYY-MM-DD). These declarations are checked for presence, not truth. Comparison references in `existingTarget` are not route claims and need not be adopted as the proposed route.

After a genuinely new page is actually published and enters a refreshed local sitemap, its route plan must be reconciled as `existing`, with evidence and review, before the snapshot can be refreshed. Record the actual publication separately; these commands do not publish pages. The checks compare exact normalized-form paths only, do not detect redirects, aliases, case variants, overlapping intent or reserved routes absent from the sitemap, and cannot establish live ownership. Refresh the local inventory after builds and independently check production before any publishing action. `publicationReadiness` checks one record's declared fields only; route reconciliation is a separate inventory-level check, not a production gate.

## Next phases

1. Complete site and project-location evidence audit, and verify coverage and prices with the business.
2. Expand the model and map existing URL inventory before adding candidate opportunities. Research sources and deduplicate search intents, with meaningful evidence and value checks.
3. Design authenticated editorial workflow, evidence-backed approvals, immutable revision history and a dashboard; integrate safely with actual publication state, not just planning JSON.
4. Deliver reviewed multilingual templates, schema and scalable sitemap architecture in controlled increments, with migration and regression tests.
5. Connect real Search Console and analytics data when authorized; implement indexing/performance reporting without inferring outcomes.
