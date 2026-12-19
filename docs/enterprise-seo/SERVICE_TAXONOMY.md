# Service taxonomy — planning and confirmation

The offline file `data/seo-planning/service-taxonomy.json` captures the ten categories and 220 named topics in Section B of the owner's brief. It is a **planning taxonomy**, not a list of new pages, a verified capability register or evidence of search demand. Some items are materials, problems or methods rather than standalone services; overlapping terms across categories are deliberately preserved for editorial consolidation. Existing site pages are unaffected.

Each category links to its existing English pillar in the local sitemap. Currently 91 topics have an `existingPage` sub-service comparison: 19 initial exact-slug matches and 72 source-inspected related-page references. Another 124 have `comparisonPages` pointing to broader service pillars, articles or problem guides; each records a source and rationale. These 215 mapped topics are leads for investigation, not verified identical intents or service capabilities. A broad pillar reference is especially weak evidence: two topics on one pillar need not share an intent. The remaining 5 terms have no explicit comparison reference; absence does not mean no related site page exists.

`existingPage` is restricted to an existing sub-service under the same category. `comparisonPages` can point to any local English sitemap route and must have a rationale; route existence and duplicate references are validated. Both sets flow into the offline shared-route workload. Source inspections and tests show that cited text exists, not that it is accurate, applicable, live or professionally reviewed. An editor must independently verify the full page, scope, business capability and search intent. Rebuild the local sitemap inventory (`npm run build && npm run seo:existing-inventory`) before reconciling changes.

## Capability decisions

All 220 taxonomy items start `unverified` **in this new planning record**. This does not reverse or dispute existing business statements; it means no separate item-level owner confirmation has yet been recorded here. Items marked `explicitlyConditional` were specifically described as subject to support in Section B; all other items still require verification before creating claims. To record a decision use `approved` or `not_offered` with a non-sensitive source reference, reviewer and review date. The tool validates those fields and checks related routes but cannot verify the source itself. Never add customer information or credentials.

Decision checks:

1. Confirm the exact scope with the business, appropriate personnel and service area; retain evidence outside public content.
2. Compare existing pillar, sub-service, problem and article pages; map overlapping intent to an authoritative page instead of creating duplicates.
3. Research actual demand and local relevance; keep unknown metrics null. A taxonomy term or exact slug match is not proof of a distinct search opportunity.
4. Draft substantial content only where justified, including electrical safety and qualified work where relevant. For structural changes require appropriate professional assessment and approvals. Avoid claims of permanent waterproofing, invented prices or brand partnerships.
5. Complete human technical review and professional EN/MS/ZH localization before any publication. The offline taxonomy cannot publish or index pages.

## Commands

- `npm run seo:taxonomy` validates taxonomy shape, decision evidence fields, duplicate IDs/names and existing route references; prints category counts.
- `npm run test:seo-taxonomy` exercises the validation.

This is one phase of the wider programme; it does not complete the 2,000+ opportunity inventory or provide a production CMS.

## Remaining unmapped topics

Swimming-pool tiling, fire-door frame installation, basement waterproofing, waterproofing maintenance and hostel flooring remain without an explicit comparison reference after this pass. This is not a determination that the site lacks related coverage, that a service is offered or that a separate page is justified. Check the complete site, owner capability, specialist safety/approval requirements and search evidence before recording a mapping or proposing copy.
