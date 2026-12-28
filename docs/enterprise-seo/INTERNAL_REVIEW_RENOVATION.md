# Internal renovation review progress

**Status: in progress; external technical and language sign-off outstanding.** Working branch `arena/e26d0613-renovix-home-services` is based on `a931226b75fcb2df7a47f810e6624d555049f28a`. Reviewers need an exact committed revision or matching preview. Production may differ and has not been verified.

## Findings addressed

- Minor refresh, mid-range renovation, kitchen, bathroom and house extension: EN/MS/ZH included/excluded scope, cost factors and process now distinguish starting price from a fixed package and make materials, trades, testing, disposal, approvals and fees quotation-specific.
- Kitchen copy identifies qualified personnel for electrical and gas work. Bathroom copy identifies waterproofing, drainage, testing limitations and curing for discussion. Extension copy calls for appropriate professional assessment and applicable authority approvals before work, and confirmation of responsibility for submissions and fees.
- Replaced expressions are preserved in `data/seo-planning/price-history/internal-review-renovation-01.json` as historical source, not approved scope, pricing or technical guidance. Existing routes remain.

## Outstanding

Qualified structural, renovation, plumbing/waterproofing, electrical and gas reviewers must review the full rendered pages, design, safe access, testing and applicable local requirements. Professional EN/MS/ZH reviewers must check meaning and terminology. The owner's final general approval is not technical or language sign-off, credential verification or approval of fixed inclusions. Remaining page and site-wide claims still need review.

## Checks

Local build, lint, type-check, 181 Node tests, pricing, metadata-price and sub-service integrity audits passed. Schema starting prices and FAQ presence were checked on 15 revised localized pages. Tests do not establish professional review or production deployment.
