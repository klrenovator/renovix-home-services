# Current branch — internal review and remaining approvals

This is an assistant-performed internal check of the current branch, not a professional language review, licensed electrical/plumbing/waterproofing sign-off, owner approval, production verification, or a publication gate. It does not cover every page or every claim.

## Checked locally

- Compared the linked catalogue starting amount and unit with each of 33 localized metadata descriptions for 11 affected sub-services: visible and concealed pipe leaks, taps, toilets, drain clearing, water heaters, sockets, lighting points, ceiling fans, distribution boards and flat-roof waterproofing. The automated regression test in `tests/subservice-scope-safety.test.mjs` checks numeric amounts and language-specific unit markers; human semantics and future catalogue changes still need review.
- Inspected locally built HTML/JSON-LD for those 33 language/page combinations. Each sampled sub-service schema used the catalogue minimum amount, its localized unit, and no fixed `price` or maximum; each had a FAQ schema. This does not prove every displayed statement is correct or that production matches.
- Targeted copy changes replace assumptions about waived call-outs, pipe length, work inclusions and damage-free drain clearing with quotation or assessment language; safety advice in selected electrical and water-heater passages directs the user to a qualified person. Source history remains under `data/seo-planning/price-history/` and is not a verified current offer.
- Local lint, type-check and 148 Node tests passed. Pricing, metadata, sub-service and blog audits passed within their stated limitations. The release preflight reports 25 planning records blocked, zero ready for further review; it is a declaration checker, not evidence of approval.

## Still needs a person with authority or evidence

1. **Owner/business:** the owner confirmed in conversation that qualified electrical personnel can be arranged for socket, lighting, fan, DB and water-heater electrical work; individual credentials, actual scope and coverage remain to be verified. The owner also stated technical and professional language reviewers are ready, but no review outcome has been received. Confirm the precise services and areas the business can serve. The approved starting prices do not approve an included scope, warranty or call-out waiver. Confirm provenance and permissions for projects and testimonials; do not alter the homepage review block without permission.
2. **Independent specialists:** a qualified Malaysian electrical specialist should review the full affected electrical and water-heater pages; suitable plumbing and waterproofing specialists should review drain chemicals, leak investigations, flat roofs and other technical statements. Confirm applicable regulations and manufacturer requirements, rather than relying on the automated checks.
3. **Professional languages:** professional EN/MS/ZH editors should review the actual complete localized pages and record the reviewer and review dates. The internal consistency checks above are not professional review or certification.
4. **Remaining editorial/evidence work:** unreviewed process, materials, metadata, FAQ and article text remains. The 27 broad overlap directions are not individual decisions on all 69 shared-route clusters. Genuine search-intent evidence, owner cluster decisions, authenticated release gates and deployment/indexability verification remain outstanding. No new planning page should be published or indexed until its required reviews and evidence are present.

Keep site routes and historical records intact. The owner must explicitly supply decisions and qualified people must perform their own reviews; do not populate approval records on their behalf.

## Reviewer handoff

`docs/enterprise-seo/REVIEWER_BRIEF_CURRENT_BATCH.md` lists the 33 page variants, specialist and language checklists, and a per-page response template. Reviewers must examine the actual branch version and return their own findings; no sign-off has been recorded.
