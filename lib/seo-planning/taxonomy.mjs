const text = v => typeof v === 'string' && v.trim().length > 0;
const validDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;

/** Editorial taxonomy: items are subjects to verify, never automatic pages. */
export function validateTaxonomy(taxonomy, snapshot) {
  const errors = [];
  if (!text(taxonomy?.source) || !Array.isArray(taxonomy?.categories)) return ['Taxonomy needs source and categories'];
  const paths = new Set((snapshot?.records ?? []).filter(p => p.category === 'service' && p.paths?.en).map(p => p.paths.en));
  const subservicePaths = new Set((snapshot?.records ?? []).filter(p => p.category === 'sub-service' && p.paths?.en).map(p => p.paths.en));
  const categoryIds = new Set(), itemIds = new Set(), pillarPaths = new Set();
  for (const category of taxonomy.categories) {
    if (!text(category.id) || categoryIds.has(category.id)) errors.push(`Duplicate or missing category id: ${category.id}`);
    categoryIds.add(category.id);
    if (!text(category.name) || !paths.has(category.existingPillar) || category.existingPillar !== `/en/services/${category.id}/` || pillarPaths.has(category.existingPillar)) errors.push(`${category.id}: missing, duplicate or incorrect existing service pillar`);
    pillarPaths.add(category.existingPillar);
    if (!Array.isArray(category.items) || !category.items.length) { errors.push(`${category.id}: missing items`); continue; }
    const names = new Set();
    for (const item of category.items) {
      const normalized = typeof item.name === 'string' ? item.name.trim().toLowerCase().replace(/\s+/g, ' ') : '';
      if (!normalized || names.has(normalized)) errors.push(`${category.id}: duplicate or missing item name ${item.name}`);
      names.add(normalized);
      if (!text(item.id) || !item.id.startsWith(`${category.id}:`) || itemIds.has(item.id)) errors.push(`${category.id}: invalid or duplicate item id ${item.id}`);
      itemIds.add(item.id);
      if (!['unverified', 'approved', 'not_offered'].includes(item.capabilityStatus)) errors.push(`${item.id}: invalid capability status`);
      if (typeof item.explicitlyConditional !== 'boolean') errors.push(`${item.id}: explicitlyConditional must be boolean`);
      if (item.existingPage && (!subservicePaths.has(item.existingPage) || !item.existingPage.startsWith(category.existingPillar) || !text(item.mappingBasis))) errors.push(`${item.id}: invalid existing sub-service mapping`);
      if (item.comparisonPages !== undefined) {
        const known = new Set((snapshot?.records ?? []).map(p => p.paths?.en).filter(Boolean));
        if (!Array.isArray(item.comparisonPages) || item.comparisonPages.length === 0) errors.push(`${item.id}: comparisonPages must be a nonempty array`);
        else {
          const seen = new Set();
          for (const ref of item.comparisonPages) {
            if (!ref || typeof ref !== 'object' || !known.has(ref.path) || !text(ref.basis) || seen.has(ref.path) || ref.path === item.existingPage) errors.push(`${item.id}: invalid or duplicate comparison page`);
            if (ref?.path) seen.add(ref.path);
          }
        }
      }
      if (item.capabilityStatus !== 'unverified' && (!text(item.evidence?.source) || !text(item.evidence?.reviewer) || !validDate(item.evidence?.reviewedOn))) errors.push(`${item.id}: business decision requires source, reviewer and valid date`);
    }
  }
  if (categoryIds.size !== paths.size) errors.push('Category count does not match existing service pillar count');
  return errors;
}

export function taxonomySummary(taxonomy) {
  return taxonomy.categories.map(category => ({
    category: category.id,
    total: category.items.length,
    unverified: category.items.filter(item => item.capabilityStatus === 'unverified').length,
    approved: category.items.filter(item => item.capabilityStatus === 'approved').length,
    notOffered: category.items.filter(item => item.capabilityStatus === 'not_offered').length,
  }));
}
