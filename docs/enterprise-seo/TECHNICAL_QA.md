# Local technical SEO and internal-link QA

Date: 2026-12-09. This audit ran against a locally built Next.js production server on the current working tree, **not** the deployed domain. A production build passed before the checks. This is not evidence of Google indexing, actual traffic, production status, real-user performance, content truth or language-review quality. No live deployment was performed.

## Results

- `npm run audit:links`: crawled 678 sitemap URLs, all HTTP 200; no orphan pages or broken page links reported; canonical link forms and 675 non-home breadcrumb schemas passed. Same-language paths were reachable from home within two clicks. Result: **12 pass, 10 warnings, 0 failures**. The 10 warnings are generic visible anchor text reused across distinct targets. They are review prompts, not proof of a ranking issue. The script did not test external destinations.
- `npm run audit:live`: **284 pass, 0 warnings, 0 failures** for its local production-server checks. Despite its name, this run was local. Checks include sample metadata, hreflang, schema, page structure, links, and quote API handling. Without email configuration the local quote endpoint returns an honest unavailable response; this is not a test of production email delivery.
- Source checks `audit:sitemap`, `audit:schema`, `audit:multilingual`, `audit:keywords`, `audit:routes`, `audit:pricing`, `audit:locations` and `audit:projects` passed. Their static checks do not confirm owner approval, factual accuracy, pricing validity or service coverage.

## Improvement implemented

Repeated sub-service links displayed a generic localized “View details” label. The link keeps its visible wording and existing URL but now has an accessible name composed from that language's action plus the localized sub-service name (for example, “View details: Floor Tile Installation”). This helps screen-reader users distinguish destinations without changing the page or implying a search ranking gain. `npm run audit:subservice-accessibility`, run against the local rebuilt server, scanned all 678 sitemap pages and found 1,020 such links per language with target-specific accessible labels; `npm run test:subservice-accessibility` covers positive and negative cases. The existing visible-anchor warnings remain; accessible names do not change what the anchor-text audit reads.

## Next checks

Verify production separately after an authorized deployment. Review generic visible anchor wording for UX and context rather than blindly repeating keywords. Obtain business verification of prices, services and coverage, and perform independent EN/MS/ZH content review. Obtain Search Console data for indexing and metrics. Keep historic project location hints distinct from verified job locations. The Putrajaya registry and Service schema were subsequently corrected without changing its URL; the legacy navigation group and directory wording still need review (see `LOCATION_PLANNING.md`).
