# Offline page performance monitoring

This tool prepares page-level reporting from an explicitly supplied export; it does not connect to Search Console, verify its source, inspect live pages, publish content, or change indexing. No real performance data is included. Access to a verified Search Console property and an appropriately scoped export must be arranged separately.

## Workflow

1. Refresh the local inventory after a local build with `npm run seo:existing-inventory`. It is not proof of live canonical or indexability status. Investigate unknown or redirected URLs separately instead of silently dropping or rewriting them.
2. Obtain an authorized Search Console **page-level** export for one property, search type, reporting period and set of filters. Convert its page, clicks and impressions columns to the JSON shape below. Preserve the exact page URLs. Record export source, search type, filters and property in `source`; date the observation. Do not combine different time periods, search types or filtered and unfiltered rows.
3. Set `completeExport` to `false` if filtered, truncated, limited or uncertain. Even an apparently complete export may omit data, and page counts are not site-wide totals. Individual page impressions can overlap between results; do not sum them as unique search demand. CTR is calculated per row only, as clicks divided by impressions; zero impressions yields `null`.
4. Store the converted file under `data/seo-planning/private/` (gitignored) or another secure local location. Avoid uploading sensitive query or customer data. Run `npm run seo:performance -- data/seo-planning/private/export.json`. Output goes to the terminal; if redirected, save it in the same protected location. Review access and retention separately; gitignore does not encrypt or prevent accidental disclosure elsewhere.
5. Investigate changes in content, search intent, seasonality and technical state before recommending improvements. Performance metrics alone do not establish search volume, keyword difficulty, rankings, conversions, causation, or indexing. Search Console performance data and local sitemap membership are not proof a URL is currently indexed; use appropriately dated inspection evidence separately.

Illustrative schema only, with **fictional** numbers (do not treat as results):

```json
{
  "source": "Illustrative fixture; property, search type and filters",
  "observedOn": "2026-12-09",
  "periodStart": "2026-11-01",
  "periodEnd": "2026-11-30",
  "completeExport": false,
  "pages": [
    { "url": "https://renovixhomeservices.my/en/", "clicks": 2, "impressions": 10 }
  ]
}
```

Validation requires exact inventory URLs on the configured site origin, unique rows, valid dates, integer counts and explicit completeness. This is a conservative local check, not proof the URL is a live canonical. Export conversion is manual; CTR and position from a source export are not imported. No cross-period comparison, automatic recommendations, dashboards, indexing API or scheduled collection is implemented.
