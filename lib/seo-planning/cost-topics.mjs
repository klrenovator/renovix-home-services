const text = value => typeof value === 'string' && value.trim().length > 0;
const date = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
/** Planning only: price values belong in the existing pricing catalogue, never this dataset. */
export function validateCostTopics(db, snapshot) {
  if (!text(db?.source) || !Array.isArray(db?.topics)) return ['Cost topic database requires a source and topics'];
  const paths = new Set((snapshot?.records ?? []).flatMap(record => Object.values(record.paths ?? {})));
  const ids = new Set(), titles = new Set(), errors = [];
  const allowedKeys = new Set(['id','kind','title','relatedExisting','decisionFactors','searchDemand','researchStatus','status','priceStatus','notes','research']);
  for (const topic of db.topics) {
    for (const key of Object.keys(topic)) if (!allowedKeys.has(key)) errors.push(`${topic.id}: unsupported field ${key}; no prices may be stored here`);
    if (!text(topic.id) || ids.has(topic.id)) errors.push(`duplicate or missing id ${topic.id}`);
    ids.add(topic.id);
    const title = typeof topic.title === 'string' ? topic.title.trim().toLowerCase().replace(/\s+/g, ' ') : '';
    if (!title || titles.has(title)) errors.push(`duplicate or missing title ${topic.title}`);
    titles.add(title);
    if (!['cost','comparison'].includes(topic.kind) || !topic.id?.startsWith(`${topic.kind}:`)) errors.push(`${topic.id}: invalid kind or id`);
    if (!Array.isArray(topic.relatedExisting) || topic.relatedExisting.length === 0 || topic.relatedExisting.some(path => !paths.has(path))) errors.push(`${topic.id}: missing or unknown existing route`);
    if (!Array.isArray(topic.decisionFactors) || topic.decisionFactors.length < 2 || topic.decisionFactors.some(f => !text(f))) errors.push(`${topic.id}: at least two meaningful decision factors required`);
    if (topic.searchDemand !== null) errors.push(`${topic.id}: search demand must remain null until sourced metric model is implemented`);
    if (!['unknown','researched'].includes(topic.researchStatus)) errors.push(`${topic.id}: invalid research status`);
    if (topic.researchStatus === 'researched' && (!text(topic.research?.source) || !date(topic.research?.observedOn))) errors.push(`${topic.id}: research needs source and valid date`);
    if (topic.status !== 'planned' || topic.priceStatus !== 'no_new_price') errors.push(`${topic.id}: this research-only dataset cannot approve pages or prices`);
    if (!text(topic.notes)) errors.push(`${topic.id}: editorial notes required`);
  }
  return errors;
}
export function summarizeCostTopics(db) {
  return {total:db.topics.length,cost:db.topics.filter(t=>t.kind==='cost').length,comparison:db.topics.filter(t=>t.kind==='comparison').length,unresearched:db.topics.filter(t=>t.researchStatus==='unknown').length};
}
