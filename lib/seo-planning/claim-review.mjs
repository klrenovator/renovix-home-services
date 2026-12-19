// A bounded source-review queue, not proof that a claim is true, false, live, or comprehensive.
const text = value => typeof value === 'string' && value.trim().length > 0;
export const allowedClaimSource = path => typeof path === 'string' && /^data\/(?:service-content\/(?:translations\/(?:ms|zh)\/)?|problem-content\/(?:translations\/(?:ms|zh)\/)?|sub-services\/content\/|blog\/content\/)[a-z0-9-]+\.ts$/.test(path);
export function validateClaimReview(db, inventory, sourceTexts) {
  if (!text(db?.source) || !Array.isArray(db?.claims) || !Array.isArray(inventory?.records) || !(sourceTexts instanceof Map)) return ['Source, claim list, local inventory and source texts required'];
  const errors = [], ids = new Set();
  const paths = new Set(inventory.records.flatMap(r => Object.values(r.paths ?? {})));
  for (const claim of db.claims) {
    if (!claim || typeof claim !== 'object' || Array.isArray(claim)) { errors.push('Invalid claim entry'); continue; }
    if (!text(claim.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(claim.id) || ids.has(claim.id)) errors.push(`invalid or duplicate claim ID: ${claim.id}`);
    ids.add(claim.id);
    if (!['safety', 'pricing', 'capability', 'coverage', 'accuracy'].includes(claim.category)) errors.push(`${claim.id}: invalid category`);
    if (claim.status !== 'pending' || !['en','ms','zh'].includes(claim.language)) errors.push(`${claim.id}: only pending EN/MS/ZH source review is supported`);
    if (!text(claim.reviewQuestion)) errors.push(`${claim.id}: review question required`);
    if (!text(claim.route) || !claim.route.startsWith(`/${claim.language}/`) || !paths.has(claim.route)) errors.push(`${claim.id}: route absent from local sitemap or mismatched language`);
    if (!allowedClaimSource(claim.sourceFile)) errors.push(`${claim.id}: invalid allowed source path`);
    else if (claim.sourceFile.includes('/translations/') && !claim.sourceFile.includes(`/translations/${claim.language}/`)) errors.push(`${claim.id}: translation source does not match language`);
    else if (!sourceTexts.has(claim.sourceFile)) errors.push(`${claim.id}: source not loaded`);
    else if (!text(claim.excerpt) || !sourceTexts.get(claim.sourceFile).includes(claim.excerpt)) errors.push(`${claim.id}: exact excerpt not found in source; re-evaluate claim`);
  }
  const byId = new Map(db.claims.filter(c => c && typeof c === 'object').map(c => [c.id, c]));
  for (const claim of db.claims) {
    if (!claim || typeof claim !== 'object' || claim.relatedClaim === undefined) continue;
    const parent = byId.get(claim.relatedClaim);
    const group = inventory.records.find(row => row.paths?.en === parent?.route);
    if (!parent || parent.language !== 'en' || claim.language === 'en' || claim.category !== parent.category || group?.paths?.[claim.language] !== claim.route) errors.push(`${claim.id}: related claim must link to an English item of the same category and sitemap group`);
  }
  return errors;
}
