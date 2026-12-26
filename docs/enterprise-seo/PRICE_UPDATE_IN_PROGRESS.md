# Owner price update — work in progress

The owner supplied 51 replacement starting prices in the connected Renovix Price Review sheet. They confirmed PU injection is RM250 **per injection point**, directed that outdated public ranges be hidden while preserving historical data, and requested that scope, labour, materials and charges be confirmed in the quotation rather than assumed. The sheet's empty decision column is not a separate scope approval. Individual capabilities and qualifications still need confirmation.

## Changes prepared

- Saved the original 51 price rows, including old ranges and scopes, in `data/seo-planning/price-history/catalogue-before-owner-update.json`; this is historical, not a current quotation or verification of those claims.
- Updated all 51 central starting-price entries, removed old public price ranges from the current catalogue, introduced a distinct per-injection-point unit, and changed catalogue-rendered scope to quotation confirmation in EN/MS/ZH. The public catalogue-backed AI feed uses the localized safe data.
- Updated 123 directly linked sub-service metadata descriptions where the old single RM amount exactly matched that row's previous starting price. The offline metadata scanner finds zero numeric mismatches in 138 literal RM descriptions; this is neither a semantic nor full-site audit.
- Saved the owner's topic-level overlap directions separately. These are not complete cluster reviews or publication approvals.

## Follow-up reconciliation (current branch)

PR #120 was merged at the owner's explicit request while incomplete; deployment has not been verified. The current branch has additional unmerged EN/MS/ZH electrical, plumbing, tiling, ceiling/partition, flooring, painting, waterproofing, welding/metal, handyman and general-renovation service-copy changes. Historical replaced strings are retained in `data/seo-planning/price-history/service-copy-batch-01.json` through `service-copy-batch-09.json`. Inline starting prices reference the catalogue; quotation-specific scope replaces old unconfirmed charges and inclusions in the revised passages. Professional language and technical review are still required.

Local type-check, lint, build, diff check and 140 Node tests pass. `npm run audit:pricing` now passes, but this is **not a full-site clean bill of health**: its range-based scanner does not validate dynamic inline prices, exempts material prices and does not establish correct scope or semantic equivalence. The new tests check that inline catalogue IDs exist and sample units and values match; selected new service-page prices were spot-checked in locally built EN/MS/ZH HTML. This is not a complete output review.

## Machine-readable and bathroom sub-service follow-up

- Search no longer constructs an unapproved maximum equal to the starting price or exports historical review dates, and uses the localized catalogue label.
- Sub-service JSON-LD now expresses a minimum price with its localized unit instead of presenting the starting price as a fixed amount. Service headline cards identify the priced scope and unit, including related-service cards.
- The public AI pricing feed no longer exposes historical `lastReviewed` dates or unconfirmed raw material lists. The old review dates remain in historical/source records and are not new-price approval evidence. The service pricing panel no longer presents that date as a review of the updated prices.
- Revised bathroom-waterproofing EN/MS/ZH metadata, leads, inclusion lists and selected FAQs to make the work and testing quotation-specific; prior strings are in `data/seo-planning/price-history/subservice-bathroom-copy-01.json`. Other process and material text still needs technical and owner review. Other sub-services, including welding metadata, still need contextual scope review.
- `scripts/audit-price-output.mjs` checks all 51 local AI rows and spot-checks PU injection schema and bathroom output in three languages. It requires a locally running built app on port 3000; it is not a live-site or comprehensive content audit.

## Scope and article reconciliation follow-up

- Service and sub-service inclusion/exclusion lists remain preserved, but are labelled in EN/MS/ZH as work to discuss, with a written-quotation confirmation and neutral bullets. This is not a substitute for reviewing specific claims elsewhere in the page, FAQs, process descriptions or metadata.
- Removed the unapproved call-out waiver from plumbing call-out EN/MS/ZH metadata, leads and FAQs; the quotation now determines fees. Reconciled welding-repair metadata, leads, scope, process and relevant FAQs in all three languages. Historical strings are in `subservice-callout-copy-01.json` and `subservice-welding-repair-copy-01.json` in the price-history folder.
- Reworked the EN/MS/ZH bathroom-rebuild guide's answer, package descriptions, example steps and selected FAQs so catalogue starting prices do not promise a fixed scope; historical copy is in `blog-bathroom-rebuild-copy-01.json`. Blog pricing tables now explicitly label each amount as a starting price.
- Local output check covers all 51 AI rows and selected bathroom, PU-injection, call-out and guide pages in EN/MS/ZH. This is a targeted regression check, not a complete semantic or live-production audit. Pricing, search and blog audits, type-check, lint, build and 140 Node tests pass locally.

## Blocking remaining work

**This follow-up is incomplete; do not represent it as a complete price reconciliation.** Many unconfirmed inclusions and promises remain outside the revised price-bearing strings. Other sub-service metadata and body text still assert specific work without quotation-specific confirmation; welding-repair and bathroom-waterproofing are only selected reconciled cases. Catalogue source rows also preserve historical scope and factors, which must not leak into public output. Inventory and reconcile prices and scope in sub-service body text and metadata, problem pages, articles, search, structured data, area content and machine-readable routes. Check old call-out waivers, packages and other promises against the owner's quotation-only direction. Review actual rendered EN/MS/ZH output and confirm no stale claims remain before treating the pricing project as complete.

The preserved old ranges are not owner-approved current maximums. Do not recreate them by guessing or advertise a starting price as a fixed price. Do not treat older date fields as proof of a review of the new prices or of technical/translation review. Real search evidence, outstanding overlap decisions, qualified technical review, professional language review and production publishing gates also remain.

See the test suite and the output of `npm run audit:pricing`, `npm run seo:metadata-price-review`, type-check, lint and build. Test results are local only and do not verify deployment.
