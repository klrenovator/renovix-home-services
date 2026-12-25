import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { CRITICAL_CHECKS, LANGUAGES, SCORE_LIMITS } from '../lib/seo-planning/workflow.mjs';
import { releasePreflight } from '../lib/seo-planning/release-preflight.mjs';

function fixture() {
  const locales = Object.fromEntries(LANGUAGES.map(lang => [lang, {
    path: `/${lang}/new-topic/`, title: 'Title', description: 'Description', h1: 'Heading', contentRef: 'reference', reviewer: 'Language reviewer', reviewedOn: '2026-12-09', reviewed: true,
    canonical: `https://renovixhomeservices.my/${lang}/new-topic/`, hreflang: Object.fromEntries(LANGUAGES.map(other => [other, `https://renovixhomeservices.my/${other}/new-topic/`])),
  }]));
  const opportunity = { id: 'test-topic', category: 'guide', title: 'Test topic', searchIntent: 'informational', source: 'source', status: 'approved', indexingStatus: 'unknown', research: {}, intentEvidence: 'Evidence reference', distinctValue: 'Distinct value', locales, routePlan: { purpose: 'new' }, review: { reviewer: 'Editorial reviewer', reviewedOn: '2026-12-09', scores: { ...SCORE_LIMITS }, criticalChecks: Object.fromEntries(CRITICAL_CHECKS.map(key => [key, true])) }, approvals: Object.fromEntries(['business', 'technical'].map(role => [role, { approved: true, reviewer: `${role} reviewer`, reviewedOn: '2026-12-09', evidenceRef: 'private reference' }])) };
  const evidence = { id: 'intent-1', opportunityId: opportunity.id, kind: 'intent_observation', keyword: 'topic', language: 'en', market: 'MY', sourceName: 'Source', sourceUrl: 'https://example.org/', observedOn: '2026-12-09', observation: 'Observed question', limitations: 'No search volume', methodology: 'Observation', periodStart: '2026-12-09', periodEnd: '2026-12-09', value: null };
  return { opportunities: [opportunity], inventory: { records: [] }, evidence: [evidence], overlap: { errors: [], clusters: [] } };
}
test('complete declarations yield further review, not permission to publish', () => {
  const result = releasePreflight(fixture());
  assert.deepEqual(result.errors, []);
  assert.equal(result.records[0].readyForFurtherReview, true);
  assert.deepEqual(result.records[0].blockers, []);
});
test('draft, technical context, missing owner and technical reviews and absent localization fail closed', () => {
  const f = fixture(); f.opportunities[0].status = 'draft'; delete f.opportunities[0].locales.zh; delete f.opportunities[0].approvals; f.evidence[0].kind = 'technical_context';
  const row = releasePreflight(f).records[0];
  for (const code of ['state_not_approved', 'editorial_or_localization_fields', 'search_intent_evidence', 'business_approval', 'technical_approval']) assert.ok(row.blockers.includes(code), code);
  assert.equal(row.readyForFurtherReview, false);
});
test('a volume metric on its own does not establish search intent', () => {
  const f = fixture(); f.evidence[0].kind = 'market_volume'; f.evidence[0].value = 100;
  const result = releasePreflight(f);
  assert.deepEqual(result.errors, []);
  assert.ok(result.records[0].blockers.includes('search_intent_evidence'));
});
test('unreviewed, stale, investigate or conflicting overlap decisions block new routes', () => {
  const f = fixture(), cluster = { candidates: [{ key: 'opportunity:test-topic' }], review: null, reviewOutdated: false };
  f.overlap.clusters.push(cluster);
  assert.ok(releasePreflight(f).records[0].blockers.includes('overlap_review'));
  cluster.review = { decision: 'consider_separate' }; cluster.reviewOutdated = true;
  assert.ok(releasePreflight(f).records[0].blockers.includes('overlap_review'));
  cluster.reviewOutdated = false; cluster.review.decision = 'investigate';
  assert.ok(releasePreflight(f).records[0].blockers.includes('overlap_review'));
  cluster.review.decision = 'improve_existing';
  assert.ok(releasePreflight(f).records[0].blockers.includes('overlap_decision_conflicts_with_new_route'));
});
test('local route collisions, bad evidence and missing data fail closed', () => {
  const f = fixture(); f.inventory.records.push({ paths: { en: '/en/new-topic/' } });
  assert.ok(releasePreflight(f).errors.some(e => e.includes('already in local sitemap')));
  f.inventory.records = []; f.evidence[0].sourceUrl = 'http://unsafe.example/';
  assert.ok(releasePreflight(f).errors.some(e => e.includes('HTTPS')));
  assert.ok(releasePreflight({ ...f, inventory: null }).errors.length);
});
test('real inventory JSON is report-only and strict mode reflects current blockers', () => {
  const raw = execFileSync(process.execPath, ['scripts/seo-release-preflight.mjs', '--json'], { encoding: 'utf8' });
  const output = JSON.parse(raw);
  assert.equal(output.totals.records, output.records.length);
  assert.equal(output.totals.blocked, output.records.filter(row => !row.readyForFurtherReview).length);
  const strict = spawnSync(process.execPath, ['scripts/seo-release-preflight.mjs', '--strict'], { encoding: 'utf8' });
  assert.equal(strict.status, output.totals.blocked ? 1 : 0);
});
