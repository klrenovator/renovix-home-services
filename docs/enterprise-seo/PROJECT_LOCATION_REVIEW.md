# Project location review and remediation

2026-12-09. The initiating brief prohibits invented local projects. The previous source registry itself identified its 28 locality tags as owner-directed approximations, not verified against each job. A valid area slug or an owner's request to assign places does not establish the actual location of a photographed job.

## Findings and change

The project detail hero, location section, portfolio listing and area/region project sections used `project.location` as actual local project proof. At the owner's request, all 28 prior tags have been restored in `data/project-content/projects.ts` as `legacyLocationHint` (the exact values were compared against the baseline). They are preserved as historical approximations, not treated as verified job locations or displayed as local project proof. The portfolio records, photographs, project URLs, canonical configuration and localized content are retained. With no verified `location`, project pages use the existing localized unverified-location message, and area/region proof sections do not list those projects.

This is a repository change only. **It has not been deployed**, and production may still show the old claims until an authorized deployment is made and verified. Do not claim the live site is fixed yet.

## Return-to-publication process

For each project, an authorized person should privately check job records or client communications to establish the actual location and permission for public disclosure. Do not commit customer names, street addresses, invoices, phone numbers or other private material. Once confirmed, add only the supported region and, if confirmed, area slug to that individual project with a non-sensitive source reference, reviewer and actual review date:

```ts
location: {
  region: "kuala-lumpur",
  area: "mont-kiara",
  verification: {
    source: "private job record reference",
    reviewer: "reviewer name or role",
    reviewedOn: "YYYY-MM-DD",
  },
},
```

This is a format example, **not evidence for any particular project**. If only a region is evidenced, omit `area`. If neither is evidenced, omit `location` entirely. When supported by records, the location is shown publicly and related area pages may display that project as local proof. Run `npm run verify:project-locations`, `npm run test:project-locations`, `npm run type-check` and `npm run build`. The build-time guard checks that the reference, reviewer and date are present and that the location resolves; neither a passing build nor a nonempty reference proves the underlying record exists or grants permission. A human must verify both.

## Checks

- Offline registry check: 28 published projects pending location evidence, 0 with a verification reference.
- Automated tests cover absent location, unsupported tag, valid format, invalid area and invalid date.
- `npm run audit:projects`, `npm run audit:locations`, `npm run type-check`, `npm run lint -- --quiet`, and `npm run build` passed in this working tree.
- Inspected the built example project page in EN/MS/ZH: each renders the localized location-not-published message. This spot check is not a full live-site crawl.
- No live deployment, Search Console inspection or external audit was performed.
