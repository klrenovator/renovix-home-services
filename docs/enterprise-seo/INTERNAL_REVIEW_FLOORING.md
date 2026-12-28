# Internal flooring review progress

**Status: in progress; external technical and language sign-off outstanding.** This working version is on `arena/e26d0613-renovix-home-services`, based on merge commit `a931226b75fcb2df7a47f810e6624d555049f28a`. Reviewers need the exact committed revision or corresponding preview, not an assumed production version.

## Findings addressed

- SPC, vinyl and laminate EN/MS/ZH scope, process, cost factors and materials now require assessment of product instructions, subfloor, moisture and quotation-specific preparation, trims and supplies. Removed universal comparative material claims; product selection and installation method remain site-specific.
- Floor removal and floor repair EN/MS/ZH scope, process and cost factors now require confirmation of protection, disposal, access, matching materials, substrate preparation and charges. Suspected structural problems require appropriate professional assessment.
- Replaced expressions are in `data/seo-planning/price-history/internal-review-flooring-01.json`, as historical source, not approved scope, current pricing or technical guidance.

## Outstanding

A flooring specialist must check each full rendered page, including product manufacturer instructions, moisture sources, floor movement, safe access, removal and disposal. Professional EN/MS/ZH reviewers must check translations and terminology. The owner's final general approval is not a specialist or language sign-off, a fixed package or an approval of individual qualifications. Other full-page and site-wide claims remain pending.

## Checks

Local build, lint, type-check, 170 Node tests, pricing, metadata-price and sub-service integrity audits passed. Schema starting prices and FAQ presence were checked on 15 revised localized pages. Local checks do not establish production deployment or professional review.
