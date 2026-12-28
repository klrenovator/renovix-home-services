# Internal review — flat roofs and tiling

**Status: in progress; external technical and language reviews outstanding.** Current working branch `arena/e26d0613-renovix-home-services` is based on `a931226b75fcb2df7a47f810e6624d555049f28a`. Supply reviewers with the exact committed revision or matching preview; later changes need re-review. Existing public pages may differ and production deployment has not been verified.

## Findings addressed

- Flat-roof waterproofing EN/MS/ZH: scope, lead, cost factors, materials, process and one FAQ no longer promise a fixed membrane method, removal or testing outcome. Site-specific drainage, compatibility, safe access, structural concerns and quotation are explicit.
- Ceramic floor tiling EN/MS/ZH: scope, cost factors and duration FAQ no longer assume a minimum charge, guaranteed relative prices or a typical fixed timeline. The English process was also updated; the Malay and Chinese source had no process section, so none was added.
- Tile removal EN/MS/ZH: scope, process, cost factors and exclusions now require written confirmation of protection, debris disposal, substrate repair and charges instead of automatically promising them.
- Historical replaced expressions are in `data/seo-planning/price-history/internal-review-waterproof-tiling-01.json`, not approved scope or technical advice. Existing pages and routes are retained.

## Outstanding

A suitable waterproofing/roof-safety and tiling specialist must review each full rendered page in every language, including safe work at height, leak diagnosis, membrane compatibility, drainage, substrate and disposal. Professional EN/MS/ZH reviewers must assess terminology and translation. Owner general final approval does not establish specialist sign-off or fixed package inclusions; all scope and fees remain quotation-specific. Remaining related pages and other claims need review. Do not claim site-wide completion or professional approvals.

## Checks

Local build, lint, type-check, 168 Node tests, pricing, metadata-price and sub-service integrity audits passed. Schema starting prices and FAQ presence were checked on the nine newly revised localized pages. These checks do not establish full-page technical or language approval or production deployment.
