# Internal painting review progress

**Status: in progress; external technical and language sign-off outstanding.** Working branch `arena/e26d0613-renovix-home-services` is based on `a931226b75fcb2df7a47f810e6624d555049f28a`. Reviewers require an exact committed revision or matching preview. Existing public pages may differ; production deployment has not been verified.

## Findings addressed

- Interior, exterior, full-house and wall-repair painting EN/MS/ZH scope, cost factors and process no longer promise two fixed coats, universal preparation, included paint, equipment, cleaning or mould treatment. The two available material sections now refer to product suitability and quotation-specific supply.
- Exterior copy addresses safe access, equipment, applicable permits, moisture and structural concerns, and does not assume paint alone stops ingress. Wall-repair copy separates investigation and suitable mould remediation from painting; visible matching is not guaranteed.
- Prior source expressions are retained in `data/seo-planning/price-history/internal-review-painting-01.json` as historical source, not technical advice, approved package scope or pricing. Existing pages and routes remain.

## Outstanding

A suitable painting and moisture specialist must review the full rendered pages, including mould, ventilation, safe work at height, equipment and coating requirements. Professional EN/MS/ZH reviewers must check meaning and terminology. The owner's final general approval is not a technical or language sign-off, fixed package or credential verification. Other full-page and site-wide claims still need review.

## Checks

Local build, lint, type-check, 173 Node tests, pricing, metadata-price and sub-service integrity audits passed. Schema starting prices and FAQ presence were checked on the 12 revised localized pages. Local checks do not establish professional review or production deployment.
