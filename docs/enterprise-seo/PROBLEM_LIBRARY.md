# Problem library — editorial planning

`data/seo-planning/problem-library.json` records the 51 problem topics listed in Section E of the owner's brief across tiling, walls, ceilings, plumbing, electrical, waterproofing, flooring, and metal/doors. Each entry has a short assessment prompt and a related existing problem URL. Prompts are **unreviewed editorial material**, not published advice, confirmed diagnoses, search-demand evidence or an offer of a specific service. A related URL is a starting point for comparison, not proof that the pages have the same intent.

All entries begin with research unknown, technical review outstanding and solution not specified. The library preserves overlaps intentionally: for example, a ceiling stain can be connected to more than one source. Do not generate a new page for each row. Check the existing related page and relevant service, other problem guides and blogs; combine overlapping intent and verify that any new page adds value. Research sources and avoid inferred search volumes.

Before publication, a qualified reviewer should assess symptoms, potential causes, safe identification, appropriate options and when professional help is necessary. Also provide accurate cost factors, maintenance, relevant verified services, useful FAQs and contextual links. Do not include unsafe electrical DIY instructions or claim a particular defect or waterproofing system will apply to every job. Structural concerns require appropriate professional assessment and approvals. Unreviewed machine translations are never publication-ready.

One additional English editorial draft, `data/seo-planning/drafts/gate-hinge-assessment.en.md`, provides a concrete starting point. It is not published or indexed. Check overlap with existing gate-alignment and rust guides and confirm that the service is offered; obtain technical, EN/MS/ZH language and other mandatory quality reviews.

## Commands

- `npm run seo:problems` validates the records, checks their related routes against the saved local sitemap inventory and prints counts. It does not crawl live production or prove semantic relevance.
- `npm run test:seo-problems` tests data and review-state validation.
- To refresh the route inventory after site changes: `npm run build && npm run seo:existing-inventory`, then rerun the problem check.

This phase does not publish pages or complete the 2,000+ opportunity inventory.
