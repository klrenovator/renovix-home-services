/** Offline, page-level observations only; not an indexing or search-volume source. */
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
const text = value => typeof value === 'string' && value.trim().length > 0;
const origin = 'https://renovixhomeservices.my';

export function analyzePerformance(input, inventory) {
  const errors = [];
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { errors: ['Input must be an object'] };
  if (!text(input.source)) errors.push('source is required');
  if (!validDate(input.observedOn)) errors.push('valid observedOn required');
  if (!validDate(input.periodStart) || !validDate(input.periodEnd) || input.periodStart > input.periodEnd) errors.push('valid ordered reporting period required');
  if (validDate(input.observedOn) && validDate(input.periodEnd) && input.observedOn < input.periodEnd) errors.push('observation date cannot precede period end');
  if (typeof input.completeExport !== 'boolean') errors.push('completeExport must be explicitly true or false');
  if (!Array.isArray(input.pages)) errors.push('pages must be an array');
  if (!Array.isArray(inventory?.records)) return { errors: [...errors, 'local inventory records required'] };
  const paths = new Set(inventory.records.flatMap(record => Object.values(record.paths ?? {})));
  const seen = new Set();
  const rows = [];
  for (const [index, page] of (Array.isArray(input.pages) ? input.pages : []).entries()) {
    const label = `pages[${index}]`;
    if (!page || typeof page !== 'object' || Array.isArray(page)) { errors.push(`${label} must be an object`); continue; }
    let url;
    try { url = new URL(page.url); } catch { errors.push(`${label} invalid URL`); continue; }
    if (url.origin !== origin || url.username || url.password || url.search || url.hash || page.url !== `${origin}${url.pathname}`) errors.push(`${label} must be a canonical-form site URL without query or fragment`);
    if (!paths.has(url.pathname)) errors.push(`${label} is not in the local sitemap inventory`);
    if (seen.has(page.url)) errors.push(`${label} duplicate URL`);
    seen.add(page.url);
    if (!Number.isSafeInteger(page.clicks) || page.clicks < 0 || !Number.isSafeInteger(page.impressions) || page.impressions < 0 || page.clicks > page.impressions) { errors.push(`${label} requires nonnegative integer clicks and impressions, with clicks no greater than impressions`); continue; }
    rows.push({ url: page.url, clicks: page.clicks, impressions: page.impressions, ctr: page.impressions ? page.clicks / page.impressions : null });
  }
  if (errors.length) return { errors };
  rows.sort ( (a, b) => b.impressions - a.impressions || a.url.localeCompare(b.url));
  return { errors, source: input.source, observedOn: input.observedOn, periodStart: input.periodStart, periodEnd: input.periodEnd, completeExport: input.completeExport, pages: rows };
}
