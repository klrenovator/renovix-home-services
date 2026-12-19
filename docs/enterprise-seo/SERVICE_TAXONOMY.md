# Service taxonomy — planning and confirmation

The offline file `data/seo-planning/service-taxonomy.json` captures the ten categories and 220 named topics in Section B of the owner's brief. It is a **planning taxonomy**, not a list of new pages, a verified capability register or evidence of search demand. Some items are materials, problems or methods rather than standalone services; overlapping terms across categories are deliberately preserved for editorial consolidation. Existing site pages are unaffected.

Each category links to its existing English pillar in the local sitemap. Nineteen items have an `existingPage` reference based only on an exact slug match; an editor must verify the actual scope and search intent before using the mapping. Many related existing sub-service routes have different names and need manual mapping; absence of `existingPage` does not mean the site has no relevant page. Rebuild the local sitemap inventory (`npm run build && npm run seo:existing-inventory`) before reconciling changes.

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
