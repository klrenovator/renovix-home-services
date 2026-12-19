// Offline human-entered evidence. Validation checks structure, not accuracy or source authenticity.
const text = v => typeof v === 'string' && v.trim().length > 0;
const validDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v;
const allowed = new Set(['id','opportunityId','kind','keyword','language','market','sourceName','sourceUrl','observedOn','observation','limitations','methodology','periodStart','periodEnd','value']);
export function validateResearchEvidence(entries, opportunities) {
  if (!Array.isArray(entries) || !Array.isArray(opportunities)) return ['Evidence and opportunities must be arrays'];
  const errors = [], ids = new Set(), candidates = new Set(opportunities.map(o => o.id));
  for (const e of entries) {
    if (!e || typeof e !== 'object' || Array.isArray(e)) { errors.push('Evidence entry must be an object'); continue; }
    for (const key of Object.keys(e)) if (!allowed.has(key)) errors.push(`${e.id}: unsupported field ${key}`);
    if (!text(e.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id) || ids.has(e.id)) errors.push(`invalid or duplicate evidence ID: ${e.id}`);
    ids.add(e.id);
    if (!candidates.has(e.opportunityId)) errors.push(`${e.id}: unknown opportunity`);
    if (!['intent_observation','technical_context','market_volume','keyword_difficulty'].includes(e.kind)) errors.push(`${e.id}: unsupported evidence kind`);
    if (!text(e.keyword) || !['en','ms','zh'].includes(e.language) || e.market !== 'MY') errors.push(`${e.id}: keyword, EN/MS/ZH language and MY market required`);
    if (!text(e.sourceName) || !text(e.observation) || !text(e.limitations) || !text(e.methodology)) errors.push(`${e.id}: source name, observation, limitations and methodology required`);
    try { const url = new URL(e.sourceUrl); if (url.protocol !== 'https:' || url.username || url.password) throw new Error(); } catch { errors.push(`${e.id}: source URL must be HTTPS without credentials`); }
    if (!validDate(e.observedOn) || !validDate(e.periodStart) || !validDate(e.periodEnd) || e.periodStart > e.periodEnd || e.periodEnd > e.observedOn) errors.push(`${e.id}: valid ordered period and observation date required`);
    if (['intent_observation','technical_context'].includes(e.kind) && e.value !== null) errors.push(`${e.id}: qualitative evidence must not contain numeric value`);
    if (e.kind === 'market_volume' && (!Number.isSafeInteger(e.value) || e.value < 0)) errors.push(`${e.id}: market volume must be a nonnegative integer`);
    if (e.kind === 'keyword_difficulty' && (!Number.isFinite(e.value) || e.value < 0 || e.value > 100)) errors.push(`${e.id}: difficulty must be within 0–100`);
    if (e.kind === 'market_volume' && text(e.sourceName) && /\b(?:google search console|search console|gsc)\b/i.test(e.sourceName)) errors.push(`${e.id}: Search Console impressions are not market search volume`);
  }
  return errors;
}
export function summarizeResearchEvidence(entries) {
  return { records: entries.length, opportunitiesWithEvidence: new Set(entries.map(e => e.opportunityId)).size, unverifiedDeclarations: entries.length };
}
