const hasText = value => typeof value === 'string' && value.trim().length > 0;
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;

/** An editorial research backlog only; no publication or diagnosis occurs here. */
export function validateProblems(library, sitemap) {
  if (!hasText(library?.source) || !Array.isArray(library?.categories)) return ['Library requires a source and categories'];
  const existingProblems = new Set((sitemap?.records ?? []).filter(row => row.category === 'problem').map(row => row.paths?.en).filter(Boolean));
  const errors = [], categories = new Set(), ids = new Set();
  for (const category of library.categories) {
    if (!hasText(category.id) || categories.has(category.id)) errors.push(`Duplicate or missing category: ${category.id}`);
    categories.add(category.id);
    if (!Array.isArray(category.items) || !category.items.length) { errors.push(`${category.id}: missing items`); continue; }
    const names = new Set();
    for (const item of category.items) {
      const name = typeof item.name === 'string' ? item.name.trim().toLowerCase().replace(/\s+/g, ' ') : '';
      if (!name || names.has(name)) errors.push(`${category.id}: duplicate or missing name ${item.name}`);
      names.add(name);
      if (!hasText(item.id) || !item.id.startsWith(`${category.id}:`) || ids.has(item.id)) errors.push(`${category.id}: duplicate or invalid id ${item.id}`);
      ids.add(item.id);
      if (!existingProblems.has(item.relatedExisting)) errors.push(`${item.id}: related existing problem route not found`);
      if (!hasText(item.assessmentFocus)) errors.push(`${item.id}: assessment prompt required`);
      if (!['unreviewed', 'reviewed'].includes(item.reviewStatus)) errors.push(`${item.id}: invalid review status`);
      if (!['unknown', 'researched'].includes(item.researchStatus)) errors.push(`${item.id}: invalid research status`);
      if (item.solutionStatus !== 'not_specified') errors.push(`${item.id}: solution is not specified in this planning library`);
      if (item.reviewStatus === 'reviewed' && (!hasText(item.review?.reviewer) || !validDate(item.review?.reviewedOn))) errors.push(`${item.id}: review needs reviewer and date`);
      if (item.researchStatus === 'researched' && (!hasText(item.research?.source) || !validDate(item.research?.observedOn))) errors.push(`${item.id}: research needs source and observation date`);
    }
  }
  return errors;
}
export function summarizeProblems(library) {
  return library.categories.map(category => ({category:category.id, topics:category.items.length, reviewed:category.items.filter(item => item.reviewStatus === 'reviewed').length, researched:category.items.filter(item => item.researchStatus === 'researched').length}));
}
