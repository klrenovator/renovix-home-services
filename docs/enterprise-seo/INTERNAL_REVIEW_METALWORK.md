# Internal metalwork review progress

**Status: in progress; external technical and language sign-off outstanding.** Working branch `arena/e26d0613-renovix-home-services` is based on `a931226b75fcb2df7a47f810e6624d555049f28a`. Reviewers need an exact committed revision or matching preview; production may differ and has not been verified.

## Findings addressed

- Window grilles, main gates, railings/fencing and awnings: EN/MS/ZH included/excluded scope and cost factors now require site assessment and quotation-specific agreement. Where process and materials sections already existed, these were also revised; Malay and Chinese window-grille source lacked those sections, so none were added.
- Grille scope retains emergency-escape considerations. Railing/awning process requires appropriately qualified professional assessment of loads, supports and applicable requirements. Awning materials no longer suggest metal roofing is safe to walk on; load and access require qualified assessment and manufacturer guidance.
- Replaced expressions are preserved in `data/seo-planning/price-history/internal-review-metal-01.json` as historical source, not approved scope, pricing or technical guidance. Existing pages and routes remain.

## Outstanding

Appropriate structural, metalwork, safety and electrical professionals must review the full rendered pages, including emergency escape, height, gaps, loading, anchorage, approval, work-at-height and hot-work requirements. Professional EN/MS/ZH reviewers must check meaning and terminology. Owner final general approval is not professional sign-off, credential verification or approval of fixed package inclusions. Remaining site-wide claims still need review.

## Checks

Local build, lint, type-check, 178 Node tests, pricing, metadata-price and sub-service integrity audits passed. Schema starting prices and FAQ presence were checked on 12 revised localized pages. Checks do not establish professional review or production deployment.
