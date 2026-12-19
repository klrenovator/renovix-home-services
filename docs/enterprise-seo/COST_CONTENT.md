# Cost and comparison content — planning phase

`data/seo-planning/cost-comparison-topics.json` contains the 21 cost intents and seven comparisons requested in Section F of the owner's brief. Every topic references an existing local-sitemap route for editorial comparison and has a list of topic-specific factors to investigate. The references are related content, **not** a decision that a separate page is justified or that each service is approved. All demand is unknown and the topics are planned; they are not published pages.

## Pricing integrity

- This planning dataset must not store prices. `data/pricing/pricing.ts` is the existing site's source of indicative prices; do not copy figures into a second registry. Its source notes and review date do not by themselves prove the figures or quoted scope are current or approved by Renovix.
- Before adding or updating an indicative figure, obtain the business's approval and a verifiable source, review its scope, unit, currency, conditions and date, and ensure the existing pricing catalogue, rendered disclaimers and translations remain consistent. The final quotation depends on job scope and site conditions.
- Do not fabricate numeric rates, fixed prices, discount claims, competitor figures, search volume or keyword difficulty. GSC impressions are not total market search volume.
- Compare existing guides and service pages before drafting. Review overlapping customer intent, real demand, genuinely useful distinctions and approved service capabilities before proposing any new page.

## Draft

`data/seo-planning/drafts/house-renovation-cost-malaysia.en.md` is an English working draft explaining scope, quotation factors and approvals. It intentionally contains no prices. It is not routed, published or indexed. It needs independent technical review, evidence of distinct intent, verified business claims, and professional Malay/Chinese localization before publication.

## Checks

- `npm run seo:cost-topics` validates the planned records, local-sitemap route references, no extra price fields and unknown demand. It is an editorial data check, not production price validation.
- `npm run test:seo-cost-topics` runs unit tests.
- `npm run audit:pricing` checks existing single-source pricing consistency; it does not establish owner approval or current market rates.
- Refresh local sitemap inventory after a build before reconciling new routes (`npm run seo:existing-inventory`).
