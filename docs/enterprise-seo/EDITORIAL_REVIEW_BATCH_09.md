# Editorial review — live spot-check and quotation consistency

Source-level corrections made on the working branch, not professional technical, business, pricing or language approval. Earlier text is retained in `data/seo-planning/editorial-revisions-batch-09.json`. Existing pages, URLs, drafts, prices and the homepage review block are preserved. Changes in this batch are not yet deployed.

## Production spot-check

In this session, public page fetches returned the updated EN handyman paragraph, EN/MS/ZH hollow-tile introductions and repair process, and EN porcelain selection lead and FAQ. These match selected excerpts from merged PR #107; they are evidence that those excerpts appeared in the fetched public pages, not proof of a complete deployment, all routes, indexing, metadata, translations or review approval. Fetched pages:

- `https://renovixhomeservices.my/en/services/handyman/`
- `https://renovixhomeservices.my/{en,ms,zh}/problems/hollow-tile-problems/` (each locale fetched separately)
- `https://renovixhomeservices.my/en/services/tiling/porcelain-tile-installation/`

The live handyman page also still advertised single-visit bundling and next-day scheduling, despite more cautious text elsewhere. The porcelain page's public pricing scope described tile supply while the page's materials, FAQ and metadata described labour-only or excluded supply. Its related tile-repair starting price displayed RM150, while the tile-repair sub-service metadata stated RM120. These are observed copy inconsistencies, not proof of current business pricing or entitlement.

## Local changes

- Updated selected EN/MS/ZH handyman scheduling, bundling and electrical descriptions to request confirmation of scope and availability; removed selected unsupported next-day expectations and added an emergency escalation caveat.
- Removed the hardcoded contradictory tile-repair metadata figure in all locales; retained the central price as-is for owner verification rather than substituting a guessed rate.
- Reworded selected porcelain supply descriptions, metadata and central pricing scope in EN/MS/ZH to ask that tile supply and scope be confirmed in writing. This does not validate the existing central price or establish that either supply or labour-only work is offered.
- Tests verify preservation and source changes, not pricing, safety, accuracy or live display. Professional EN/MS/ZH language and qualified technical review and business verification remain pending. Other prices, durations, claims and supply descriptions across the site were not audited in full.

Before deployment, owner should confirm actual tile-repair pricing, porcelain supply options, scope, scheduling and electrical qualifications; a qualified professional and language reviewers should check applicable copy. No search-demand or approval claim is implied.
