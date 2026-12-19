/** Offline editorial planning only. Nothing here publishes or creates routes. */
export const LANGUAGES = ['en', 'ms', 'zh'];
export const SCORE_LIMITS = Object.freeze({ originality: 20, intent: 15, accuracy: 15, semantic: 10, localRelevance: 10, trust: 10, links: 5, experience: 5, conversion: 5, language: 5 });
export const CRITICAL_CHECKS = Object.freeze(['distinctIntent', 'noUnsupportedClaims', 'technicalAccuracy', 'safety', 'noKeywordStuffing', 'internalLinks', 'canonical', 'hreflang', 'serviceAndCoverageApproval']);
export const STATES = Object.freeze(['planned', 'draft', 'in_review', 'approved', 'published', 'needs_improvement', 'excluded']);

const text = value => typeof value === 'string' && value.trim().length > 0;
const date = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;

/** Validation of records, independent of whether they are ready to publish. */
export function validateRecord(record) {
  const errors = [];
  if (!text(record.id) || !/^[a-z0-9-]+$/.test(record.id)) errors.push('id must be a stable lowercase slug');
  for (const key of ['category', 'title', 'searchIntent', 'source']) if (!text(record[key])) errors.push(`${key} is required`);
  if (!STATES.includes(record.status)) errors.push('invalid status');
  if (!['unknown', 'not_indexed', 'indexed', 'excluded'].includes(record.indexingStatus)) errors.push('invalid indexing status');
  if (record.status !== 'published' && record.indexingStatus === 'indexed') errors.push('only published records can be recorded as indexed');
  if (record.indexingStatus === 'indexed' && (!text(record.indexingEvidence?.source) || !date(record.indexingEvidence?.observedOn))) errors.push('indexed status requires a source and observation date');
  for (const metric of ['searchVolume', 'keywordDifficulty']) {
    const entry = record.research?.[metric];
    if (entry != null && (!Number.isFinite(entry.value) || entry.value < 0 || !text(entry.source) || !date(entry.observedOn))) errors.push(`${metric} requires a nonnegative value, source and observation date`);
  }
  if (record.research?.competition != null && (!text(record.research.competition.observation) || !text(record.research.competition.source) || !date(record.research.competition.observedOn))) errors.push('competition requires observation, source and date');
  return errors;
}

/** Explicit human reviews are mandatory; 85 is necessary, never sufficient. */
export function publicationReadiness(record) {
  const errors = validateRecord(record);
  const review = record.review ?? {};
  let score = 0;
  for (const [key, max] of Object.entries(SCORE_LIMITS)) {
    const n = review.scores?.[key];
    if (!Number.isInteger(n) || n < 0 || n > max) errors.push(`score ${key} must be an integer from 0 to ${max}`);
    else score += n;
  }
  if (score < 85) errors.push('quality score is below 85');
  if (!text(review.reviewer) || !date(review.reviewedOn)) errors.push('named reviewer and review date required');
  for (const key of CRITICAL_CHECKS) if (review.criticalChecks?.[key] !== true) errors.push(`critical check ${key} not passed`);
  if (!text(record.intentEvidence) || !text(record.distinctValue)) errors.push('intent evidence and distinct value required');
  const paths = new Set();
  for (const lang of LANGUAGES) {
    const variant = record.locales?.[lang];
    if (!variant || !text(variant.path) || !variant.path.startsWith(`/${lang}/`) || !/^\/[a-z0-9/-]+\/$/.test(variant.path) || variant.path.includes('//') || !text(variant.title) || !text(variant.description) || !text(variant.h1) || !text(variant.contentRef) || !text(variant.reviewer) || !date(variant.reviewedOn) || variant.reviewed !== true) {
      errors.push(`${lang} needs a localized path, metadata, content reference and professional review`);
      continue;
    }
    if (paths.has(variant.path)) errors.push('localized paths must be distinct');
    paths.add(variant.path);
    if (variant.canonical !== `https://renovixhomeservices.my${variant.path}`) errors.push(`${lang} canonical must reference its own URL`);
    if (LANGUAGES.some(other => variant.hreflang?.[other] !== `https://renovixhomeservices.my${record.locales?.[other]?.path}`)) errors.push(`${lang} requires reciprocal hreflang URLs`);
  }
  return { ready: errors.length === 0, score, errors };
}

export function validateInventory(records) {
  const errors = [];
  const ids = new Set();
  const titleIntents = new Map();
  for (const record of records) {
    if (ids.has(record.id)) errors.push(`duplicate id: ${record.id}`);
    ids.add(record.id);
    if (text(record.title) && text(record.searchIntent)) {
      const key = `${record.title.trim().toLowerCase().replace(/\s+/g, ' ')}|${record.searchIntent.trim().toLowerCase()}`;
      if (titleIntents.has(key)) errors.push(`duplicate title and intent: ${titleIntents.get(key)} / ${record.id}`);
      else titleIntents.set(key, record.id);
    }
    for (const error of validateRecord(record)) errors.push(`${record.id}: ${error}`);
    if (['approved', 'published'].includes(record.status)) {
      for (const error of publicationReadiness(record).errors) errors.push(`${record.id}: ${error}`);
    }
  }
  return errors;
}

/** Counts only records present in this planning inventory, never the live site. */
export function summarize(records) {
  const statuses = Object.fromEntries(STATES.map(status => [status, 0]));
  const languages = Object.fromEntries(LANGUAGES.map(lang => [lang, { drafted: 0, reviewed: 0 }]));
  let indexed = 0;
  for (const record of records) {
    if (record.status in statuses) statuses[record.status]++;
    if (record.indexingStatus === 'indexed') indexed++;
    for (const lang of LANGUAGES) {
      if (text(record.locales?.[lang]?.contentRef)) languages[lang].drafted++;
      if (record.locales?.[lang]?.reviewed === true && text(record.locales?.[lang]?.reviewer) && date(record.locales?.[lang]?.reviewedOn)) languages[lang].reviewed++;
    }
  }
  return { masters: records.length, statuses, indexed, languages };
}
