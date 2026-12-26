# Internal review progress — electrical scope

**Status: in progress; external approvals outstanding.** The baseline is merge commit `6a87aea443b1dd559d09a40ce6bd6142c60a2db4`; current corrections are on branch `arena/7d4c7193-renovix-home-services`. Do not treat these internal checks as technical, owner, or professional translation sign-off. Record a commit or preview revision before asking reviewers to sign off.

## Findings and corrections

- Socket addition EN/MS/ZH cost factors implied that a bundled visit was necessarily cheaper. Corrected to quotation-specific wording. English process and materials also implied a standard socket or nearest feed without a complete assessment; revised them to require qualified assessment and an agreed scope.
- Ceiling-fan EN/MS/ZH included-work and process lists implied an existing point could be used and promised a wobble-free, quiet result. Revised the scope and process to require assessment of electrical supply, controls, structural support and applicable manufacturer instructions, with installation and checks by appropriately qualified personnel. Exact work and charges require a written quotation.
- Full-house wiring EN/MS/ZH included-work lists and process implied a new distribution board and specified a universal sequence. Revised them to require assessment by qualified personnel and quotation-specific scope and checks.
- Water-heater EN/MS/ZH process and suitability implied an existing connection was suitable and gave unconditional performance comparisons. Revised them to require site assessment and qualified electrical work, with scope and charges confirmed in writing.
- Lighting-point EN/MS/ZH scope, cost factors and process no longer imply bundled work is cheaper or that a particular route and reinstatement are automatically included. Qualified assessment and a written quotation are explicit.
- Distribution-board EN/MS/ZH suitability, scope and process no longer imply every repeated trip needs circuit separation or that a particular new board and protection configuration are automatically included. Qualified assessment and testing requirements remain to be confirmed for the site.
- Prior expressions are retained in `data/seo-planning/price-history/internal-review-electrical-01.json` through `internal-review-electrical-03.json` as historical source, not technical guidance or approved inclusions.

## Outstanding decisions and evidence

1. A qualified electrical reviewer must check the **entire** socket and fan pages in all three languages, including the remaining suitability, exclusions and FAQs, electrical safety, support, isolation, testing and applicable Malaysian requirements. Record the reviewer's role, applicable sources, decision and exact revision.
2. Professional EN, MS and ZH reviewers must check meaning and terminology against the reviewed technical source. Availability of reviewers is not an approval.
3. The owner stated “Owner approval” in this conversation and instructed that the owner approval be treated as final. This general approval does not specify a reviewed revision, certify individual qualifications or establish a fixed package. Confirm actual service coverage, quotation practice and any specific inclusion or charge where needed. No individual credentials have been independently verified.
4. The other pages in `REVIEWER_BRIEF_CURRENT_BATCH.md` remain pending, including remaining distribution-board, lighting, water-heater and rewiring content. Do not represent the 129 localized variants or the wider site as fully reviewed.

## Checks

The preceding socket/fan working version passed build, lint, type-check, 161 Node tests, pricing and sub-service integrity audits; six built localized pages had expected schema starting prices and FAQ presence. The latest rewiring/heater working version passed build, lint, type-check, 162 Node tests, pricing and sub-service integrity audits; six built localized pages had expected schema starting prices and FAQ presence. The latest lighting/board working version passed build, lint, type-check, 163 Node tests, pricing and sub-service integrity audits; six built localized pages had expected schema starting prices and FAQ presence. These checks do not establish technical correctness, full-page language approval or production deployment.
