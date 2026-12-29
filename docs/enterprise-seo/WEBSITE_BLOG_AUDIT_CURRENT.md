# Website and blog review — active working batch

Branch `arena/2eba5d7d-renovix-home-services`; based on `8ad9e11b41e025374c31771ca7b6cae67be82651`. This is an internal local assessment, not production verification or certification that all site copy is complete.

## Scope and fixes

- Reviewed and revised the house-painting cost guide, flooring service pillar and ceiling-stain safety guide in EN/MS/ZH. See `INTERNAL_REVIEW_BLOG_PAINTING_01.md`, `INTERNAL_REVIEW_FLOORING_PILLAR_01.md` and `INTERNAL_REVIEW_BLOG_CEILING_01.md` for changes and retained history.
- The business-hours scanner now accepts one additional narrowly phrased emergency-services instruction while still flagging service-availability claims. Local business audit passes; it is not independent verification of business details.
- Targeted technical and language reviews, site-wide body-copy and dynamic price reconciliation, production deployment/quote-email verification, approved project evidence and staged publication are still outstanding. Existing reviewed passages do not imply the rest of a page or site is approved.
- `audit:authority` remains failing on contextual urgency and guarantee leads, including safety instructions and negated guarantees. These require item-by-item review; do not suppress wholesale or weaken safety wording merely to make the audit pass.
- Offline inventories, passing scanners and link checks are not proof of search demand, quality, actual indexing, credentials, project evidence, or live behavior. No additional pages were published and the homepage review block was not changed.

## Local checks

Local build, lint, type-check and 194 tests passed. Pricing, blog, business, sub-service, search, route, multilingual, metadata-price, claim-review, sitemap, schema, security, quote-flow, project and location checks passed within their stated limits. A local crawl of the built site returned 200 for 678 sitemap URLs, with no broken internal links or orphan pages and 10 generic-anchor warnings. Selected visible wording and corresponding FAQ JSON-LD were checked on the three revised pages in all languages. The local 51-row AI pricing output and selected price/schema pages were checked; this is not full price reconciliation.

The final authority audit did not pass: 56 textual leads, including negated guarantees and emergency safety instructions. They require individual review, and their count is not a count of confirmed false claims. The crawl used a local build, not production; quote-flow source audit does not verify email delivery.

## Follow-up batch

See `INTERNAL_REVIEW_BLOG_FLOORING_01.md` for the subfloor guide and handyman scope revisions and `AUTHORITY_LEAD_TRIAGE_CURRENT.md` for the preceding snapshot of 57 textual leads. Latest local build, lint, type-check and 197 tests passed, along with selected audits. The authority audit still exits non-zero and independent reviewers remain outstanding. The 678-page crawl above preceded this follow-up build and is not a live-site result.

## Waterproofing and bathroom guide follow-up

See `INTERNAL_REVIEW_BLOG_WATERPROOF_BATH_01.md` for EN/MS/ZH system selection, test limitations, safe access and bathroom decision-copy revisions. `AUTHORITY_LEAD_TRIAGE_CURRENT.md` now records 63 current textual leads, not automatic errors or independent sign-off. Full site and production verification remain outstanding.

## Grout guide and problem page follow-up

See `INTERNAL_REVIEW_GROUT_GUIDE_01.md` for EN/MS/ZH maintenance, leak-assessment and quote-scope changes. The authority snapshot now records 67 textual leads. This internal review does not cover every related tiling page, establish technical or language sign-off or verify production.

## Wet-area tiling problem-page follow-up

See `INTERNAL_REVIEW_WET_TILE_PROBLEMS_01.md` for the bathroom-tile and moisture-near-tiles revisions, plus case-by-case coverage wording on the two pages and the grout problem page. The authority snapshot now has 68 textual leads. Other shared tiling base content remains under review.

## Broken and cracked tile follow-up

See `INTERNAL_REVIEW_DRY_TILE_PROBLEMS_01.md` for distinct EN/MS/ZH problem-page revisions and current limits. The authority snapshot now records 73 textual leads, including two urgency questions that were qualified rather than removed; independent review and full-site verification remain outstanding.

## Loose and hollow tile follow-up

See `INTERNAL_REVIEW_LOOSE_HOLLOW_TILES_01.md` for EN/MS/ZH scope and remaining review. The current authority snapshot has 75 textual leads, including qualified or negated expressions; it is not a sign-off.

## Uneven and kitchen tile follow-up

See `INTERNAL_REVIEW_UNEVEN_KITCHEN_TILES_01.md` for EN/MS/ZH revisions and review limitations. Existing lippage is distinguished from a wet-area drainage fall; kitchen access and specialist work require case-specific agreement.

## Shared tile property and coverage follow-up

See `INTERNAL_REVIEW_TILING_SHARED_01.md`: the nine tile problem pages share qualified property-type cards, while the shared service/problem areas-block footer now states KL/Selangor availability is case-by-case. Individual area pages and other service categories remain outside this batch.

## Consolidated prior-pending review (2026-12-09)

For current branch-local checks, scanner-report correction, full 51-row feed and 153 localized schema consistency checks, and remaining blockers, see `PENDING_REVIEW_2026-12-09.md`. Earlier counts and branch references above are historical snapshots, not current approval or production verification.

## Consolidated review follow-up

See `PENDING_REVIEW_2026-12-09.md`, `OWNER_EMERGENCY_SERVICE_01.md` and `INTERNAL_REVIEW_ELECTRICAL_PILLAR_FOLLOWUP_01.md` for the current branch changes, owner attestations, local crawl results and unresolved independent checks. Earlier branch references, tests and warning totals above are historical.
