import { LANGUAGES } from './workflow.mjs';
const text = value => typeof value === 'string' && value.trim().length > 0;
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;

/** Offline local sitemap comparison, not a runtime publisher or live route check. */
export function validateRouteCollisions(records, snapshot) {
  if (!Array.isArray(records) || !Array.isArray(snapshot?.records)) return ['Planning records and local sitemap inventory required'];
  const errors = [], claimed = new Map(), existing = new Set();
  for (const group of snapshot.records) for (const path of Object.values(group.paths ?? {})) existing.add(path);
  for (const record of records) {
    if (record.status === 'excluded') continue;
    for (const lang of LANGUAGES) {
      const path = record.locales?.[lang]?.path;
      if (path === undefined || path === null || path === '') continue;
      if (typeof path !== 'string' || !path.startsWith(`/${lang}/`) || !/^\/[a-z0-9/-]+\/$/.test(path) || path.includes('//')) { errors.push(`${record.id}: invalid ${lang} route`); continue; }
      if (claimed.has(path)) errors.push(`${record.id}: route ${path} already claimed by ${claimed.get(path)}`);
      else claimed.set(path, record.id);
    }
    if (!['approved', 'published'].includes(record.status)) continue;
    const plan = record.routePlan;
    if (!['new', 'existing'].includes(plan?.purpose)) { errors.push(`${record.id}: approved or published records require routePlan purpose new or existing`); continue; }
    if (plan.purpose === 'new') {
      for (const lang of LANGUAGES) {
        const path = record.locales?.[lang]?.path;
        if (existing.has(path)) errors.push(`${record.id}: proposed new route already in local sitemap: ${path}`);
      }
    } else {
      const matchingGroups = snapshot.records.filter(group => LANGUAGES.every(lang => text(record.locales?.[lang]?.path) && group.paths?.[lang] === record.locales[lang].path));
      if (matchingGroups.length !== 1) errors.push(`${record.id}: existing routes must match one complete EN/MS/ZH sitemap group`);
      if (!text(plan.evidence) || !text(plan.reviewer) || !validDate(plan.reviewedOn)) errors.push(`${record.id}: existing route plan requires evidence, reviewer and date`);
    }
  }
  return errors;
}
