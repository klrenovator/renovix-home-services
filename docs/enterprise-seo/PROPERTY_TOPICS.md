# Property-type research topics

`data/seo-planning/property-topics.json` contains 12 initial research subjects: seven residential and five commercial. These are **not** approved master pages, a complete property taxonomy, evidence of demand or a claim that Renovix serves those properties. They overlap with the 24 planning records and with the service, problem and cost datasets; their counts must not be added together. The offline dashboard shows their count separately.

Each topic lists decision factors, related routes in the local sitemap and a preliminary overlap note. Related routes are comparison starting points, not proof the pages already answer the intent. Examples: the condominium approval candidate overlaps an existing approval checklist; rental handover overlaps the handyman content and unpublished rental checklist; terrace extension needs structural and authority review; office and shop topics need business capability confirmation.

## Editorial process

1. Inspect existing English, Malay and Chinese pages and actual search evidence. Consider improving an existing canonical page first; a property label by itself is not a distinct customer intent.
2. Confirm supported service scope, property type, location and working arrangements with Renovix. Do not promise commercial capability, response times, credentials, rates or approvals without evidence.
3. Establish useful and demonstrably distinct content, not a service-by-property matrix of near-duplicates. Obtain applicable legal, building-management, technical and safety review. Structural changes need appropriate professional assessment and approvals; electrical work needs qualified personnel.
4. Only transfer a justified opportunity into the master workflow after research and deduplication. Meet the 85/100 score and all critical checks, and obtain professional EN/MS/ZH review before a publication decision. This dataset cannot approve or publish pages.

`npm run seo:property-topics` checks field structure and known local route references; `npm run test:seo-property-topics` exercises the safeguards. Research and demand must remain unknown in this dataset. The checks cannot verify factual accuracy, routes on the live site, distinctness, service availability or source reliability. Refresh the sitemap inventory after a local build before rechecking. No routes or content pages are created by this phase.
