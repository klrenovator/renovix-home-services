/** Checks editorial route triage against the current *local* inventory.
 * This does not grant approval, infer search demand, or change runtime routes. */
export function checkRouteDecisions(opportunities, decisions, inventory) {
  const errors = [];
  if (!Array.isArray(opportunities) || !Array.isArray(decisions) || !Array.isArray(inventory?.records)) return ['invalid inputs'];
  const ids = new Set(opportunities.map(item => item.id));
  const seen = new Set();
  const enPaths = new Set(inventory.records.map(item => item.paths?.en).filter(Boolean));
  for (const row of decisions) {
    if (!row || typeof row !== 'object') { errors.push('invalid decision'); continue; }
    if (!ids.has(row.id)) errors.push(`unknown opportunity: ${row.id}`);
    if (seen.has(row.id)) errors.push(`duplicate opportunity: ${row.id}`);
    seen.add(row.id);
    if (!['existing','published','investigate'].includes(row.decision)) errors.push(`invalid decision: ${row.id}`);
    if (!enPaths.has(row.target)) errors.push(`missing local target: ${row.id}`);
    if (typeof row.rationale !== 'string' || row.rationale.trim().length < 25) errors.push(`missing rationale: ${row.id}`);
    if (row.decision === 'published' && !row.target?.startsWith('/en/blog/')) errors.push(`published target is not a blog guide: ${row.id}`);
  }
  for (const id of ids) if (!seen.has(id)) errors.push(`missing decision: ${id}`);
  return errors;
}
