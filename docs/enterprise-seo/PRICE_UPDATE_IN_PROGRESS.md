# Owner price update — work in progress

The owner supplied 51 replacement starting prices in the connected Renovix Price Review sheet. They confirmed PU injection is RM250 **per injection point**, directed that outdated public ranges be hidden while preserving historical data, and requested that scope, labour, materials and charges be confirmed in the quotation rather than assumed. The sheet's empty decision column is not a separate scope approval. Individual capabilities and qualifications still need confirmation.

## Changes prepared

- Saved the original 51 price rows, including old ranges and scopes, in `data/seo-planning/price-history/catalogue-before-owner-update.json`; this is historical, not a current quotation or verification of those claims.
- Updated all 51 central starting-price entries, removed old public price ranges from the current catalogue, introduced a distinct per-injection-point unit, and changed catalogue-rendered scope to quotation confirmation in EN/MS/ZH. The public catalogue-backed AI feed uses the localized safe data.
- Updated 123 directly linked sub-service metadata descriptions where the old single RM amount exactly matched that row's previous starting price. The offline metadata scanner finds zero numeric mismatches in 138 literal RM descriptions; this is neither a semantic nor full-site audit.
- Saved the owner's topic-level overlap directions separately. These are not complete cluster reviews or publication approvals.

## Follow-up reconciliation (merged PR #121)

PR #120 was merged at the owner's explicit request while incomplete; deployment has not been verified. Merged PR #121 included EN/MS/ZH electrical, plumbing, tiling, ceiling/partition, flooring, painting, waterproofing, welding/metal, handyman and general-renovation service-copy changes. Historical replaced strings are retained in `data/seo-planning/price-history/service-copy-batch-01.json` through `service-copy-batch-09.json`. Inline starting prices reference the catalogue; quotation-specific scope replaces old unconfirmed charges and inclusions in the revised passages. Professional language and technical review are still required.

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

## Current-branch sub-service follow-up

- Revised concealed-leak repair EN/MS/ZH metadata and selected FAQs to confirm investigation, opening and reinstatement in the written quotation instead of promising a fixed package.
- Revised flat-roof waterproofing metadata and selected FAQs to make preparation, drainage and existing-membrane suitability assessment-specific.
- Corrected ceiling-fan metadata, lead and FAQs in all three languages: a light point is not automatically suitable, and electrical supply, protection and structural mounting require qualified assessment. A wobbling fan should be stopped and inspected, not repaired by the customer.
- Preserved replaced source expressions in `data/seo-planning/price-history/subservice-scope-safety-batch-01.json`. These are historical, not verified scope or advice. Owner, technical and professional language review remains necessary; other unreviewed process text and pages remain.
- Local build, lint, type-check, 143 Node tests, price and sub-service integrity audits pass. Generated EN/MS/ZH HTML and JSON-LD for these three pages were spot-checked; this does not verify all claims, languages professionally or deployment.

## Additional current-branch sub-service batch

- Revised EN/MS/ZH socket, lighting point and distribution board metadata, leads and FAQs to require qualified assessment and avoid assuming circuits, extension leads or protection devices are automatically safe. Tripping is a reason for qualified assessment, not repeated resetting.
- Reconciled visible pipe repair metadata, lead, scope list and FAQs: the previous one-metre promise is no longer shown; actual extent, materials, testing and reinstatement require quotation confirmation.
- Historical replaced expressions are preserved in `data/seo-planning/price-history/subservice-scope-safety-batch-02.json`. These passages are not owner approval, technical certification or professional language review. Other process copy and pages remain unreviewed.
- Local lint, type-check, build, 145 Node tests, pricing and sub-service audits pass. Selected EN/MS/ZH built-page JSON-LD prices and FAQs for these four pages were spot-checked; this does not verify all claims or production deployment.

## Plumbing follow-up batch

- Reconciled tap replacement and toilet-repair metadata and selected FAQs across EN/MS/ZH, replacing unconfirmed fitting, repair and reinstatement assumptions with assessment and written quotation.
- Revised drain-unblocking guidance to avoid a damage-free guarantee, warn against mixing drain chemicals and ask users to confirm responsibility for shared drains with the appropriate management or operator.
- Revised water-heater metadata, lead, materials and FAQs to require qualified electrical assessment, confirm protection and mounting and make plumbing/electrical coordination and charges quotation-specific.
- Historical expressions are retained in `data/seo-planning/price-history/subservice-scope-safety-batch-03.json`. These changes are not technical or professional language approval; other body/process text and pages still require review.
- Local build, lint, type-check, 147 Node tests, pricing and sub-service audits pass. The four affected pages' EN/MS/ZH built JSON-LD prices and FAQ presence were spot-checked; no production or complete semantic verification is implied.

## Internal review handoff

See `docs/enterprise-seo/CURRENT_BRANCH_REVIEW.md` for the targeted 33-page metadata/schema check, passed local tests and the remaining owner, specialist, language and evidence decisions. This is not an approval or production certification.

## Tiling, SPC and PU follow-up

- Revised EN/MS/ZH metadata, leads and selected FAQs for ceramic floor tiling, tile hacking, SPC flooring and PU injection. Starting prices come from the existing owner-supplied catalogue; work, materials, disposal, access and reinstatement are confirmed in the quotation.
- Replaced absolute claims about no substrate damage, guaranteed no-hacking injection or stopping all water, and universal SPC product comparisons with assessment-specific wording. PU injection remains RM250 per injection point.
- Historical source expressions are in `data/seo-planning/price-history/subservice-scope-safety-batch-04.json`. The reviewer brief now includes 45 localized variants; no technical or professional language approval has been received. Other process, materials and body text still needs review.
- Local build, lint, type-check, 150 Node tests and pricing/sub-service audits pass. The additional four pages' EN/MS/ZH generated schema prices and FAQs were spot-checked, including PU injection per point. Production remains unverified.

## Flooring follow-up

- Revised EN/MS/ZH vinyl, laminate, floor removal and floor repair metadata, leads and FAQs: product suitability, moisture, disposal and repair scope now depend on assessment and the written quotation.
- Removed unconditional comparative performance claims and an assumption that squeaking cannot indicate structural issues; suitable professional assessment remains necessary where structural damage is suspected.
- Historical source expressions are in `data/seo-planning/price-history/subservice-scope-safety-batch-05.json`. The reviewer brief lists 57 localized variants. Owner availability confirmation is not specialist or professional language approval, and unreviewed process/material copy remains.
- Local build, lint, type-check and 151 Node tests pass; pricing and sub-service audits pass. These four pages’ EN/MS/ZH built JSON-LD minimum prices and FAQ presence were spot-checked. Production remains unverified.

## Renovation and rewiring follow-up

- Revised EN/MS/ZH kitchen renovation, bathroom renovation and house extension metadata, leads and FAQs to make work, approvals, testing, materials and charges dependent on assessment and written quotation. Structural concerns and required approvals are referred to appropriately qualified professionals and relevant authorities.
- Revised full-house wiring metadata, lead and FAQs to remove an unsafe suggestion that rewiring issues are rarely urgent; warning signs prompt qualified assessment, and immediate danger prompts appropriate emergency help.
- Historical expressions remain in `data/seo-planning/price-history/subservice-scope-safety-batch-06.json`. The reviewer brief lists 69 language variants; no specialist or professional language approval has been received. Other process/material copy and pages remain unreviewed.
- Local build, lint, type-check and 152 Node tests pass; pricing and sub-service audits pass. EN/MS/ZH generated schema prices and FAQ presence for these four pages were spot-checked. Production remains unverified.

## Painting and minor-renovation follow-up

- Revised EN/MS/ZH metadata, leads and selected FAQs for minor refresh, mid-range renovation and four painting sub-services. Prices remain catalogue starting prices; materials, protective measures, labour and fees require a written quotation.
- Replaced unconfirmed labour-only, fixed-coat, occupancy and included-scaffolding claims. Mould and recurring peeling require source assessment and suitable remediation; paint alone is not presented as a solution. Work at height and structural or electrical/gas work require appropriate qualified assessment and approvals.
- Local lint, type-check, build, 153 tests, pricing, metadata-price and sub-service audits passed. Schema starting prices and FAQ presence were checked on the 18 newly built localized pages; this does not verify complete body copy or production.
- Replaced source expressions are preserved in `data/seo-planning/price-history/subservice-scope-safety-batch-07.json`. The reviewer brief now lists 87 localized variants; these internal changes are not specialist or professional language approval. Unreviewed body, process and materials copy remains.

## Ceiling and partition follow-up

- Revised EN/MS/ZH metadata and leads for flat plaster ceiling, L-box, drywall partition and ceiling repair. Ceiling-repair FAQs now advise keeping away from unstable ceilings and prompt professional assessment rather than asserting a single cause or guaranteed repair.
- Local lint, type-check, build, 154 tests, pricing, metadata-price and sub-service audits passed. Schema starting prices and FAQ presence were checked on all 12 newly built localized pages, not the full body or production.
- Previous source expressions are preserved in `data/seo-planning/price-history/subservice-scope-safety-batch-08.json`. The reviewer brief now lists 99 variants. Other body, process and materials claims require review; these changes are not owner, specialist or language approvals.

## Metalwork follow-up

- Revised EN/MS/ZH metadata, leads and FAQs for window grilles, gates, railings/fencing and awnings. Safety-critical railings and awnings require appropriate professional assessment; grille design must consider emergency escape. Scope and finishes require quotation confirmation.
- Local lint, type-check, build, 155 tests, pricing, metadata-price and sub-service audits passed. Schema starting prices and FAQ presence were checked on all 12 newly built localized pages; this does not verify the entire page or production.
- Replaced source expressions are preserved in `data/seo-planning/price-history/subservice-scope-safety-batch-09.json`. The brief now lists 111 variants. Remaining body, process and materials claims and the complete rendered pages still require owner, specialist and language review.

## Handyman follow-up

- Revised EN/MS/ZH metadata, leads and FAQs for five handyman services. Removed the outdated RM60 hourly FAQ claim; the owner-supplied catalogue starting price is RM80 per hour. Minimum bookings, billing basis, travel, parts and other charges remain quotation-specific.
- Local lint, type-check, build, 157 tests, pricing, metadata-price and sub-service audits passed. Schema prices and FAQ presence were checked on 15 newly built pages, and the three hourly pages had no RM60 claim; this does not verify the entire site or production.
- Clarified mounting support assessment, specialist electrical work and the limitations of grout/silicone. Historical expressions are in `data/seo-planning/price-history/subservice-scope-safety-batch-10.json`. The brief now lists 126 variants; remaining body and materials copy and the complete rendered pages still require review.

## Waterproofing full-body follow-up

- Revisited bathroom waterproofing and PU injection beyond metadata and FAQs. PU scope lists, cost factors, materials and process in EN/MS/ZH now make quotation and assessment conditional and avoid promising full penetration or leak elimination. Bathroom duration, cost factors and English materials/process wording were qualified; its metadata clarifies the proposed removal/reinstatement scope.
- Local lint, type-check, build, 159 tests, pricing, metadata-price and sub-service audits passed. Schema prices and FAQ presence were checked on six built pages; outdated PU process guarantees were absent. This is not production verification or full-page approval.
- Replaced source expressions are preserved in `data/seo-planning/price-history/subservice-scope-safety-batch-11.json`. The reviewer brief covers 129 variants; specialist, owner and language review remains pending, including other full-page claims.

## Blocking remaining work

**This follow-up is incomplete; do not represent it as a complete price reconciliation.** Many unconfirmed inclusions and promises remain outside the revised price-bearing strings. Other sub-service metadata and body text still assert specific work without quotation-specific confirmation; welding-repair and bathroom-waterproofing are only selected reconciled cases. Catalogue source rows also preserve historical scope and factors, which must not leak into public output. Inventory and reconcile prices and scope in sub-service body text and metadata, problem pages, articles, search, structured data, area content and machine-readable routes. Check old call-out waivers, packages and other promises against the owner's quotation-only direction. Review actual rendered EN/MS/ZH output and confirm no stale claims remain before treating the pricing project as complete.

The preserved old ranges are not owner-approved current maximums. Do not recreate them by guessing or advertise a starting price as a fixed price. Do not treat older date fields as proof of a review of the new prices or of technical/translation review. Real search evidence, outstanding overlap decisions, qualified technical review, professional language review and production publishing gates also remain.

See the test suite and the output of `npm run audit:pricing`, `npm run seo:metadata-price-review`, type-check, lint and build. Test results are local only and do not verify deployment.

## Painting cost-guide follow-up

The existing house-painting-by-property-type guide now distinguishes catalogue starting prices from quotation-specific work, preparation, coats, supply and site access in EN/MS/ZH. See `INTERNAL_REVIEW_BLOG_PAINTING_01.md`. This is not full blog or website reconciliation; independent technical and professional language reviews remain outstanding.
