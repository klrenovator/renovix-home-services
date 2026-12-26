# Owner price update — work in progress, do not deploy

The owner supplied 51 replacement starting prices in the connected Renovix Price Review sheet. They confirmed PU injection is RM250 **per injection point**, directed that outdated public ranges be hidden while preserving historical data, and requested that scope, labour, materials and charges be confirmed in the quotation rather than assumed. The sheet's empty decision column is not a separate scope approval. Individual capabilities and qualifications still need confirmation.

## Changes prepared

- Saved the original 51 price rows, including old ranges and scopes, in `data/seo-planning/price-history/catalogue-before-owner-update.json`; this is historical, not a current quotation or verification of those claims.
- Updated all 51 central starting-price entries, removed old public price ranges from the current catalogue, introduced a distinct per-injection-point unit, and changed catalogue-rendered scope to quotation confirmation in EN/MS/ZH. The public catalogue-backed AI feed uses the localized safe data.
- Updated 123 directly linked sub-service metadata descriptions where the old single RM amount exactly matched that row's previous starting price. The offline metadata scanner finds zero numeric mismatches in 138 literal RM descriptions; this is neither a semantic nor full-site audit.
- Saved the owner's topic-level overlap directions separately. These are not complete cluster reviews or publication approvals.

## Blocking remaining work

**Do not merge or deploy yet.** `npm run audit:pricing` currently fails, flagging 200 occurrences of prices in existing service prose, multilingual copy and FAQ material that are no longer backed by the removed ranges. Each occurrence needs contextual review against the actual approved service, unit and scope. Some occurrences may be legitimate distinct services, not duplicates of a starting price. Do not mass-replace numbers merely because they match. Inventory and reconcile additional prices in sub-service body text, problem pages, articles, structured metadata, search, area content and machine-readable routes; perform comprehensive EN/MS/ZH output checks. Check old call-out waiver, package inclusions and other promises outside catalogue-rendered rows against the owner's quotation-only direction.

The preserved old ranges are not owner-approved current maximums. Do not recreate them by guessing or advertise a starting price as a fixed price. Do not treat older date fields as proof of a review of the new prices or of technical/translation review. Real search evidence, outstanding overlap decisions, qualified technical review, professional language review and production publishing gates also remain.

See the test suite and the output of `npm run audit:pricing`, `npm run seo:metadata-price-review`, type-check, lint and build. Test results are local only and do not verify deployment.
