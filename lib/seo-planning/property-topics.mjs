// Research-only topics: not a route generator, approval system or evidence of demand.
const text = value => typeof value === 'string' && value.trim().length > 0;
export function validatePropertyTopics(db, inventory) {
  if (!text(db?.source) || !Array.isArray(db?.topics) || !Array.isArray(inventory?.records)) return ['Property topics need a source, topics array and local inventory'];
  const paths = new Set(inventory.records.flatMap(row => Object.values(row.paths ?? {})));
  const errors = [], ids = new Set(), titles = new Set();
  const keys = new Set(['id', 'title', 'propertyGroup', 'relatedExisting', 'decisionFactors', 'overlapNotes', 'searchDemand', 'researchStatus', 'businessApproval', 'status']);
  for (const topic of db.topics) {
    if (!topic || typeof topic !== 'object' || Array.isArray(topic)) { errors.push('Each topic must be an object'); continue; }
    for (const key of Object.keys(topic)) if (!keys.has(key)) errors.push(`${topic.id}: unsupported field ${key}`);
    if (!text(topic.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(topic.id) || ids.has(topic.id)) errors.push(`invalid or duplicate id: ${topic.id}`);
    ids.add(topic.id);
    const title = text(topic.title) ? topic.title.trim().toLowerCase().replace(/\s+/g, ' ') : '';
    if (!title || titles.has(title)) errors.push(`missing or duplicate title: ${topic.title}`);
    titles.add(title);
    if (!['residential', 'commercial'].includes(topic.propertyGroup)) errors.push(`${topic.id}: invalid property group`);
    if (!Array.isArray(topic.relatedExisting) || !topic.relatedExisting.length || topic.relatedExisting.some(path => !paths.has(path))) errors.push(`${topic.id}: missing or unknown existing route`);
    if (!Array.isArray(topic.decisionFactors) || topic.decisionFactors.length < 2 || topic.decisionFactors.some(factor => !text(factor))) errors.push(`${topic.id}: at least two decision factors required`);
    if (!text(topic.overlapNotes)) errors.push(`${topic.id}: overlap notes required`);
    if (topic.searchDemand !== null || topic.researchStatus !== 'unknown') errors.push(`${topic.id}: research and demand must remain unknown in this dataset`);
    if (topic.businessApproval !== 'unverified' || topic.status !== 'planned') errors.push(`${topic.id}: only unverified, planned candidates allowed`);
  }
  return errors;
}
export function summarizePropertyTopics(db) {
  return { total: db.topics.length, residential: db.topics.filter(t => t.propertyGroup === 'residential').length, commercial: db.topics.filter(t => t.propertyGroup === 'commercial').length, demandAndBusinessUnverified: db.topics.length };
}
