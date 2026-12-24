# Editorial review — balcony, damp walls and price-metadata comparison

Local source-level edits, not owner, waterproofing, electrical, legal or professional language approval. Original excerpts are preserved in `data/seo-planning/editorial-revisions-batch-10.json`; no routes, drafts or homepage reviews were deleted. This batch is not yet deployed.

## Selected production spot-check

In this session public page fetches of the EN handyman and porcelain installation pages displayed selected wording from merged PR #108. This is evidence only for the fetched excerpts, not a comprehensive deployment, canonical, language or indexing check. The EN wall-seepage sub-service still presented an unverified rain-versus-pipe diagnosis and permanent-outcome language. Qualified review of previously deployed text remains pending.

## Changes in this batch

- Reviewed the balcony waterproofing and wall seepage sub-service sources in EN/MS/ZH. Revised 73 selected strings across those sources, bathroom tiling metadata and the balcony catalogue scope/translations. Added three localized balcony-assessment preparation FAQs covering occupant access, management coordination and immediate danger.
- Replaced selected deterministic claims about leak sources, prescribed coatings, permanent repairs and next-rain confirmation with assessment-based wording; added site-specific safe-access guidance. Other text is not yet fully reviewed and can still imply guaranteed methods, outcomes, scope, availability or costs.
- Identified nine metadata comparison leads across bathroom tiling, balcony waterproofing and wall seepage (three locales each) relative to linked catalogue figures. Some had different units and scope, so do not assume the figures were directly comparable. Removed the specific metadata price assertions while retaining existing catalogue amounts. The business must verify the true units, scope, current rates and quote terms; no replacement rates were invented.
- Clarified conflicting balcony retiling language across catalogue and sub-service sources by asking for written scope confirmation. This does not establish which services are available or validate prices.

## Reproducible offline review

`npm run seo:metadata-price-review` parses static TypeScript catalogue and sub-service sources using the TypeScript compiler API, then compares literal RM numbers in localized `metaDescription` fields with linked catalogue starting numbers. It reports **review leads**, not errors or diagnoses. A source-only run after edits scanned 10 sub-service files and found 138 descriptions with RM amounts, with no descriptions lacking a numerical match to the linked starting figure. This does not establish correct units, product scope, price validity or accuracy; it ignores ranges without repeated RM, body content, dynamic expressions, non-RM currencies, live rendering and prices outside the sub-service metadata. Different figures may be legitimate. It fails on parse errors, duplicate catalogue IDs, non-literal starting prices, or unknown pricing IDs in inspected records. `npm run test:seo-metadata-price-review` exercises parsing, mismatched figures, multiple amounts and failure paths.

## Outstanding

Business must verify pricing, availability, ownership of moisture assessments, repair scope, workmanship and follow-up. Qualified waterproofing and work-at-height specialists must review all applicable claims and methods, with local building-management and legal input where relevant. Professional EN/MS/ZH language review remains pending. Other sub-service and problem pages remain unreviewed; evidence and earlier prices are not independently validated. Passing checks or matching numbers does not constitute approval.
