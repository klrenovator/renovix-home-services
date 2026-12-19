# Shared-route editorial review queue

Run `npm run seo:overlap-review` to group records that explicitly reference the **same existing local-sitemap path**. The command reads the master opportunity, service taxonomy, problem, location, cost/comparison and property planning datasets. It does not add their counts as unique opportunities. The counts are dataset records, not unique opportunities, and change with the underlying data. No human review decisions have been recorded. Assistant preliminary analysis of three clusters is documented in `OVERLAP_TRIAGE_BATCH_01.md`; it is not a human sign-off.

A shared path is only a starting point, not proof of duplicate content or shared intent. Different paths can overlap; unlinked and differently worded topics are missed. A broad existing page can be related to several legitimately different intents. Matching paths do not prove the route is live, canonical, indexable, accurate, or an approved business service. Review the existing content, customer intent, actual evidence, local language versions and incremental value manually. Improve an existing page where appropriate rather than manufacturing new pages.

## Recording a human decision

The optional `data/seo-planning/overlap-reviews.json` array starts empty. A reviewer can record an aggregate triage decision per shared path, with the exact candidate keys printed in the queue:

```json
[
  {
    "path": "/en/example/",
    "candidateKeys": ["opportunity:example-one", "property:example-two"],
    "decision": "investigate",
    "reviewer": "Named reviewer",
    "reviewedOn": "2026-12-09",
    "rationale": "Explain evidence examined and remaining questions."
  }
]
```

This is a fictional shape, not an actual decision; replace the example path and keys only after reviewing a real queue entry. Accepted decisions are `investigate`, `improve_existing`, `consider_separate` and `exclude`. A decision is an editorial triage declaration for the group, not a change to any candidate, a publication action, or proof that all candidates in a group have the same outcome. Record per-candidate rationale in the master planning workflow before acting. Never put confidential customer data in this tracked file.

A changed group membership marks its review outdated; stale or duplicate route entries cause an error when the group disappears. The checker does **not** detect changes to titles, content, search evidence, business availability or reviewer credentials. Re-review when any relevant evidence changes. `consider_separate` does not bypass distinct-intent evidence, verified capabilities, 85/100 score, critical checks or professional EN/MS/ZH review.

Run `npm run test:seo-overlap-review` for unit tests. Refresh the local sitemap inventory after a build; there is no live-site or Search Console connection. No routes, content, indexing or publication settings are changed.
