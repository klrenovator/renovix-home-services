/**
 * Offline release preflight for the planning inventory. It does not create,
 * publish, noindex, deploy or submit a page and cannot validate human claims.
 */
import { LANGUAGES, publicationReadiness, validateInventory } from './workflow.mjs';
import { validateRouteCollisions } from './route-collisions.mjs';
import { validateResearchEvidence } from './research-evidence.mjs';

const text = value => typeof value === 'string' && value.trim().length > 0;
const date = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
// A numerical volume alone does not establish a distinct reader intent.
const evidenceKinds = new Set(['intent_observation']);

/** Input must already have a structurally valid inventory and overlap report. */
export function releasePreflight({ opportunities, inventory, evidence, overlap }) {
  const errors = [];
  if (!Array.isArray(opportunities) || !Array.isArray(inventory?.records) || !Array.isArray(evidence) || !Array.isArray(overlap?.clusters) || !Array.isArray(overlap?.errors)) {
    return { errors: ['Planning records, local sitemap inventory, research evidence and overlap report are required'], records: [] };
  }
  errors.push(...validateInventory(opportunities), ...validateRouteCollisions(opportunities, inventory), ...validateResearchEvidence(evidence, opportunities), ...overlap.errors);
  if (errors.length) return { errors, records: [] };

  // Validate hypothetical approval in one pass rather than rechecking the full
  // inventory for every record. Preserve excluded records as excluded.
  const hypothetical = opportunities.map(record => record.status === 'excluded' ? record : { ...record, status: 'approved' });
  const routeErrors = validateRouteCollisions(hypothetical, inventory);
  const routeBlocked = new Set(routeErrors.map(error => error.split(': ', 1)[0]));
  const evidenceById = new Map();
  for (const entry of evidence) if (evidenceKinds.has(entry.kind)) evidenceById.set(entry.opportunityId, (evidenceById.get(entry.opportunityId) ?? 0) + 1);
  const clustersByKey = new Map();
  for (const cluster of overlap.clusters) for (const candidate of cluster.candidates) {
    const list = clustersByKey.get(candidate.key) ?? []; list.push(cluster); clustersByKey.set(candidate.key, list);
  }
  const records = opportunities.map(record => {
    const blockers = [];
    if (!['approved', 'published'].includes(record.status)) blockers.push('state_not_approved');
    if (!publicationReadiness(record).ready) blockers.push('editorial_or_localization_fields');
    if (record.status === 'excluded' || routeBlocked.has(record.id)) blockers.push('route_reconciliation');
    const matchingEvidence = evidenceById.get(record.id) ?? 0;
    if (!matchingEvidence) blockers.push('search_intent_evidence');
    for (const role of ['business', 'technical']) {
      const review = record.approvals?.[role];
      if (review?.approved !== true || !text(review.reviewer) || !date(review.reviewedOn) || !text(review.evidenceRef)) blockers.push(`${role}_approval`);
    }
    const key = `opportunity:${record.id}`;
    const relevant = clustersByKey.get(key) ?? [];
    if (relevant.some(cluster => !cluster.review || cluster.reviewOutdated || cluster.review.decision === 'investigate')) blockers.push('overlap_review');
    if (record.routePlan?.purpose === 'new' && relevant.some(cluster => ['improve_existing', 'exclude'].includes(cluster.review?.decision))) blockers.push('overlap_decision_conflicts_with_new_route');
    const languages = LANGUAGES.filter(lang => record.locales?.[lang]?.reviewed === true && text(record.locales[lang].reviewer) && date(record.locales[lang].reviewedOn));
    return { id: record.id, state: record.status, routePurpose: record.routePlan?.purpose ?? null, reviewedLanguages: languages, matchingSearchEvidence: matchingEvidence, relatedSharedRouteClusters: relevant.length, blockers, readyForFurtherReview: blockers.length === 0 };
  });
  return { errors: [], records };
}
