# Location planning and existing URL reconciliation

`data/seo-planning/location-opportunities.json` records 47 named localities supplied in the user's brief and business profile. Each is linked to one or more related existing English area pages from the locally built sitemap. These are **review candidates**, not new pages, evidence of individual search demand or confirmation that Renovix serves every address. The existing public site has 53 locality guides; this 47-name list is the set extracted from the named brief, not a complete inventory of the 53 guides. See `existing-pages.json` for the local sitemap inventory.

All location-coverage decisions in this new planning dataset begin `unverified`; this is not a statement that Renovix does not serve the places or a deletion of existing guides. Record owner-confirmed decisions with a non-sensitive source, reviewer and review date. The check only validates the presence and format of this evidence, not the truth of it.

## Mapping caveats

- **Ampang:** the existing site has KL Ampang and Selangor Ampang Jaya guides. Determine the customer's intended boundary rather than assuming the two are interchangeable.
- **Brickfields and KLCC:** the existing links lead to broader Brickfields–Mid Valley and KL City Centre guides. Their scope needs editorial review before splitting or merging any topic.
- **Putrajaya:** Putrajaya is a federal territory, according to [Malaysia's government portal](https://www.malaysia.gov.my/en/government/kenali-malaysia/flag-of-malaysia). The working tree now records the correct territory and no longer emits false Selangor containment in the area's Service schema or the area hero badge. The existing `/en/areas/selangor/putrajaya/` URL and its other language versions remain unchanged. `selangor` remains a historical navigation group, not an administrative classification. The region directory and breadcrumb still group the page under Selangor; evaluate their wording and navigation separately without deleting existing pages or URLs. No production deployment has been made.

## Publication workflow

1. Confirm actual coverage, service scope and travel limits with the business. A published area page or the user's list alone does not confirm every service or property in that location.
2. Review existing area and service content and identify local search intent from a real source. Preserve established URLs; merge overlapping intents.
3. Research verifiable local property and access considerations, subject to sources and building-specific rules. Do not infer completed projects, condominium coverage, local partners, customer claims or pricing.
4. Create service-location candidates only if demand, unique content, availability and conversion relevance justify a distinct page. No name-swapping templates or doorway pages.
5. Obtain technical review and professional English, Malay and Chinese localization before publication. Use approved routes, reciprocal hreflang and self-canonicals only for genuine equivalents.

`npm run seo:locations` validates the dataset and references against the saved local sitemap; `npm run test:seo-locations` tests coverage and route checks. These commands do not crawl production or connect to Search Console. Refresh the snapshot after a site build with `npm run seo:existing-inventory` before using it to evaluate new routes.
