// Exact shared route references are triage signals, not semantic duplicate detection.
const text = value => typeof value === 'string' && value.trim().length > 0;
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
const decisions = new Set(['investigate', 'improve_existing', 'consider_separate', 'exclude']);

export function collectCandidates({ opportunities, problems, taxonomy, locations, costs, properties }) {
  const records = [];
  const add = (dataset, id, title, paths) => {
    if (!text(id) || !text(title)) throw new Error(`${dataset}: candidate must have an id and title`);
    const refs = (Array.isArray(paths) ? paths : paths ? [paths] : []).filter(Boolean);
    if (refs.some(path => typeof path !== 'string')) throw new Error(`${dataset}:${id}: invalid route reference`);
    records.push({ key: `${dataset}:${id}`, title, paths: [...new Set(refs)] });
  };
  for (const r of opportunities) add('opportunity', r.id, r.title, r.existingTarget);
  for (const c of problems.categories) for (const r of c.items) add('problem', r.id, r.name, r.relatedExisting);
  for (const c of taxonomy.categories) for (const r of c.items) add('service', r.id, r.name, [r.existingPage, ...(r.comparisonPages ?? []).map(ref => ref.path)].filter(Boolean));
  for (const r of locations.locations) add('location', r.id, r.name, r.relatedExisting);
  for (const r of costs.topics) add('cost', r.id, r.title, r.relatedExisting);
  for (const r of properties.topics) add('property', r.id, r.title, r.relatedExisting);
  if (new Set(records.map(r => r.key)).size !== records.length) throw new Error('Duplicate dataset candidate key');
  return records;
}

export function buildOverlapReport(candidates, inventory, reviews) {
  const errors = [];
  if (!Array.isArray(candidates) || !Array.isArray(inventory?.records) || !Array.isArray(reviews)) return { errors: ['Candidates, inventory and review array required'] };
  const known = new Set(inventory.records.flatMap(row => Object.values(row.paths ?? {})));
  const byPath = new Map();
  for (const candidate of candidates) for (const path of candidate.paths) {
    if (!known.has(path)) { errors.push(`${candidate.key}: route absent from local inventory: ${path}`); continue; }
    if (!byPath.has(path)) byPath.set(path, []);
    byPath.get(path).push({ key: candidate.key, title: candidate.title });
  }
  const clusters = [...byPath].filter(([, items]) => items.length > 1).sort(([a], [b]) => a.localeCompare(b));
  const validPaths = new Set(clusters.map(([path]) => path));
  const reviewMap = new Map();
  for (const review of reviews) {
    if (!review || typeof review !== 'object' || Array.isArray(review)) { errors.push('Invalid review entry'); continue; }
    if (!validPaths.has(review.path)) errors.push(`Review references missing shared-route cluster: ${review.path}`);
    if (reviewMap.has(review.path)) errors.push(`Duplicate review path: ${review.path}`);
    if (!decisions.has(review.decision) || !text(review.reviewer) || !validDate(review.reviewedOn) || !text(review.rationale) || !Array.isArray(review.candidateKeys) || review.candidateKeys.length < 2 || review.candidateKeys.some(key => !text(key)) || new Set(review.candidateKeys).size !== review.candidateKeys.length) errors.push(`${review.path}: review needs a permitted decision, named reviewer, valid date, rationale and unique reviewed candidate keys`);
    reviewMap.set(review.path, review);
  }
  if (errors.length) return { errors };
  return {
    errors, candidates: candidates.length,
    withoutRouteReference: candidates.filter(candidate => candidate.paths.length === 0).length,
    clusters: clusters.map(([path, items]) => {
      const sorted = items.sort((a, b) => a.key.localeCompare(b.key));
      const review = reviewMap.get(path) ?? null;
      const reviewOutdated = review ? JSON.stringify([...review.candidateKeys].sort()) !== JSON.stringify(sorted.map(item => item.key).sort()) : false;
      return { path, candidates: sorted, review, reviewOutdated };
    }),
  };
}
