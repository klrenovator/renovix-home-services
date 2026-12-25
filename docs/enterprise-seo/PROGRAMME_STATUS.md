# SEO programme status and next production batches

**Historical snapshot:** For the latest branch pre-publication blockers, local audit results and the new offline preflight, see `PUBLICATION_PREFLIGHT.md`. The older numbers and phase descriptions below are not live state.

Snapshot: 2026-12-09. Counts below describe the local working branch, not the live site or Google index. Refresh the commands listed below before relying on them later.

## Where the 2,000+ goal stands

| Measure | Current local snapshot | Interpretation |
|---|---:|---|
| Distinct master-topic planning goal | 2,000+ | Goal, not a promise that 2,000 separate pages are justified |
| Master-topic planning records | 25 | Unvalidated examples, not 25 approved pages |
| Of those: planned / English drafts | 17 / 8 | Drafts are unpublished and require substantive review |
| Approved / published planning records | 0 / 0 | No new planning record has reached approval or recorded publication |
| Professionally reviewed MS / ZH drafts | 0 / 0 | Language work remains outstanding |
| Local existing sitemap groups / language URLs | 226 / 678 | Existing inventory, not new pages from this programme; not live indexing evidence |
| Official technical-context observations | 8 | Not evidence of search volume or demand |
| Recorded overlap decisions | 0 | Shared-target cases need editorial investigation |

The 25 examples are 1.25% of 2,000 as a **raw inventory count**, but 0% of the goal is established as validated, approved or published. There is no defensible completion percentage for genuinely distinct, evidence-backed opportunities until validation is done. One master topic is not three language URLs. The 220 taxonomy topics, 51 problem topics, 47 locality entries, 28 cost/comparison topics and 12 property topics overlap each other and the 25 records: they must not be summed or presented as unique approved pages. The overlap command currently reports 383 candidate entries across its inputs and 69 exact shared-route clusters; these are review workloads, not unique demand or a complete semantic-duplicate audit.

## Work completed so far

- Local baseline and sitemap inventory; legacy project location hints preserved separately from evidence-backed locations.
- Offline planning, candidate-path collision, research evidence, overlap, dashboard and batch-workload tooling. The new `work-batches.html` organises all candidate records for review; it does not create pages, publish or connect to Google Search Console.
- Eight unpublished English drafts, existing-page improvement briefs, and a 29-entry claim-review queue. All queued excerpts have local wording revisions but still require appropriate owner, technical and professional language review.
- Selected local accessibility, Putrajaya classification and dependency remediation. Changes in this active branch have not been deployed; any previous merged work must be verified independently in production.
- The homepage customer-review block remains unchanged by owner instruction.

## How the phases work

The programme is being done in phases, but some safety and existing-page improvements were brought forward alongside planning. These phases overlap; a later number does not mean earlier work is fully closed.

1. **Baseline and risk control (in progress):** preserve URLs/data, verify current live state and hosting access, review safety/claims, confirm business services, service areas, pricing, project evidence and permissions. Owner and specialist verification remains open.
2. **Research and deduplication (in progress):** collect actual query/intent evidence, compare against existing pages, combine overlapping intent and record include/merge/exclude decisions. Technical source notes are useful context but are not demand data.
3. **Editorial pilot (started, not approved):** finish and review small batches of high-value briefs and drafts. Demonstrate distinct value, technical accuracy and review scoring; do not assume every candidate deserves a new page.
4. **Multilingual and technical delivery (not yet complete):** professional EN/MS/ZH review, localized metadata, canonical and reciprocal hreflang checks, and migration-safe category/language sitemap design. Do not auto-index incomplete translations.
5. **Controlled release and measurement (not started for these drafts):** owner-approved staged deployment, live verification, then monitor real Search Console and analytics data. Review performance and improve or merge content before scaling.
6. **Scale iteratively toward 2,000+ (future):** repeat the evidence, deduplication, review and release cycle; stop or combine where distinct customer value cannot be demonstrated. Larger 3,000–10,000+ scales are conditional, not delivery guarantees.

## Next practical batches

1. Resolve the 69 shared-route clusters and other semantic overlaps with human decisions. Initial assistant triage for three clusters (condo approvals, grout and bathroom leaks) is in `OVERLAP_TRIAGE_BATCH_01.md`; it is not a signed human decision. Keep existing pages and drafts; decisions are planning only.
2. Obtain real, dated search evidence. A read-only Search Console export can show observed performance of existing pages and queries, not total market search volume; access-controlled keyword tools or first-party research can supplement it. Do not upload private data into Git.
3. Owner confirms which services and locations are actually offered, current pricing/quote policy, personnel qualifications and project permissions. No inference from existing copy is sufficient.
4. Select a first cohort only after those checks. For each: existing-page enhancement versus distinct new page, sources and reader value, verified claims, technical review, EN/MS/ZH professional review, score at least 85/100 and all critical checks. The number of approved pages may be smaller than the candidate batch.
5. Verify production access, backup and deployment plan before release; publish in controlled batches and measure live canonical, hreflang, sitemap, accessibility and performance outcomes.

## Reproduce the snapshot

Run `npm run seo:planning`, `npm run seo:overlap-review`, `npm run seo:research-evidence`, `npm run audit:seo-claim-review`, and `npm run audit:seo-drafts`. Rebuild before `npm run seo:existing-inventory` and regenerate `npm run seo:dashboard` if inventory inputs change. Automated checks inspect local declarations and structure, not factual truth, professional quality or actual live indexing.

Latest workload snapshot: 383 candidate records form 60 shared-route connected groups, 84 singly linked groups and 5 unmapped candidates. They are not validated unique opportunities; see `WORK_BATCHES.md`.

Latest mapping batches: 196 previously unmapped service terms now reference related existing source pages for comparison only. All 220 taxonomy terms remain capability-unverified. No new pages or owner approvals resulted.

Some new comparison references are broad pillars or related articles/problems; they signal further review, not identical intent or verified capability.

Five taxonomy terms remain without a comparison reference; see `SERVICE_TAXONOMY.md`. Comparisons are not validated demand or approved pages.
