# Offline SEO planning dashboard

Open `dashboard.html` in this directory to see the last generated report. It is a static, local repository artifact, not an authenticated website admin panel or live dashboard. It is not served from `public/` or connected to production, Google Search Console, analytics or a publishing action. Anyone with access to the repository can read it; do not put customer information, credentials or private job records into these datasets.

## Refresh

```sh
npm run build
npm run seo:existing-inventory
npm run seo:dashboard
npm run test:seo-dashboard
```

The report generator checks that the saved inventory matches the locally built sitemap and that referenced draft files exist under the planning drafts directory. It validates planning, taxonomy, problem, locality and cost datasets and refuses to regenerate the report if validation fails. A failed run leaves any old report unchanged; therefore do not treat an existing `dashboard.html` as current unless the latest command succeeds. Build output and the snapshot are not proof of the current production deployment. No timestamp is invented.

## Interpreting counts

- Existing groups and URLs are grouped from local sitemap hreflang entries. They include static and utility pages and are **not** a count of indexed pages or qualified master content topics.
- Planning status counts apply only to `opportunities.json`, not the entire live site. Dataset topic counts overlap each other and must not be added together as distinct master pages.
- Language labels reflect declared draft references and review fields, not proof of linguistic quality or deployment. Readiness checks validate fields, not whether an expert verified the underlying content or facts.
- The report has no live impressions, clicks, rankings, conversions or indexing data. Those need an authorized, separately designed data integration.

Human review of distinct search intent, service availability, facts, technical safety, location coverage and professional localization is mandatory before any publication. Do not connect the report directly to a production release flow without authenticated approvals, revision history and server/build-side enforcement.
