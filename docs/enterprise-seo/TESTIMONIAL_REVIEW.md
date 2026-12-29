# Homepage testimonials — provenance review required

## Local findings

The EN/MS/ZH source dictionaries (`i18n/en.ts`, `i18n/ms.ts`, `i18n/zh.ts`) each contain nine testimonial entries with names, areas, service labels and quotations. Their attribution strings present them as posted on Google; `components/home/ReviewsSection.tsx` displays a Google icon and five star glyphs and duplicates the array for its marquee. Nine entries per language are not evidence of nine independent or genuine reviews. The local source alone does not establish whether any quoted person, project, location or Google review is real, whether the quotation is accurate or whether permission was granted.

`data/site.ts` records an owner decision dated 2026-10-09 to retain the block and leave the review-profile link empty while the profile had no Google reviews. `PROJECT_OWNER_PENDING.md` describes an earlier five-card presentation and notes provenance was not independently verified. These historical statements do not establish the profile's current review count or the authenticity of the current nine entries. Live website and Google profile were not checked in this phase.

This is a priority trust and accuracy risk: the visible Google attribution should be supported by actual source evidence. Following the user's instruction in this conversation to leave the block as it is, no reviews, labels or layout were modified here. The instruction to retain the presentation does not independently verify the testimonials. Do not create review schema, ratings or replacement testimonials from unverified material.

## Owner statement — 2026-12-09

The owner stated in this conversation that all homepage testimonials are genuine and had appeared on the Google Business Profile. These are owner attestations only; source links, exact quotations, current profile status and independent provenance have not been verified. The owner also stated that customers gave permission for website reuse and Malay/Chinese translation. This is an owner attestation, not independent verification of individual permissions. Professional translation review remains pending. The owner instruction to leave the homepage review block unchanged remains in force.

## Owner decision and evidence needed

For each testimonial, obtain the exact public review/source, date, accurate quote, customer attribution and applicable permission for website reuse and translation. Store any private proof outside this repository in an appropriately controlled location; do not commit personal contact details. A professional reviewer should compare translations to the approved original. Verify current live profile separately. If evidence is unavailable, request explicit owner approval to hide or revise the public attribution while preserving source data, then review and test the agreed change in EN/MS/ZH before deployment. Keeping data internally is not a claim that it is verified.

`npm run audit:seo-testimonials` inventories local static dictionary structure and labels without printing names or quotations; `npm run test:seo-testimonials` tests parsing. A passing inventory is not a provenance, legal-consent, semantic, Google-profile or live-site check. `npm run audit:schema` is a separate existing structured-data check, not proof the visible testimonials are genuine.
