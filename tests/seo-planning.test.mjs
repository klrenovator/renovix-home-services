import test from 'node:test';
import assert from 'node:assert/strict';
import { CRITICAL_CHECKS, LANGUAGES, SCORE_LIMITS, publicationReadiness, summarize, validateInventory } from '../lib/seo-planning/workflow.mjs';

function complete() {
  const locales = Object.fromEntries(LANGUAGES.map(lang => [lang, {
    path: `/${lang}/example/`, title: 'Title', description: 'Description', h1: 'Heading', contentRef: 'reviewed-copy',
    reviewer: 'Reviewer', reviewedOn: '2026-12-09', reviewed: true,
    canonical: `https://renovixhomeservices.my/${lang}/example/`,
    hreflang: Object.fromEntries(LANGUAGES.map(other => [other, `https://renovixhomeservices.my/${other}/example/`])),
  }]));
  return { id: 'test-page', category: 'guide', title: 'Guide', searchIntent: 'informational', source: 'editorial', status: 'approved', indexingStatus: 'unknown',
    intentEvidence: 'Customer query evidence', distinctValue: 'Distinct intent reviewed', locales,
    research: { searchVolume: null, keywordDifficulty: null, competition: null },
    review: { reviewer: 'Reviewer', reviewedOn: '2026-12-09', scores: { ...SCORE_LIMITS }, criticalChecks: Object.fromEntries(CRITICAL_CHECKS.map(check => [check, true])) } };
}

test('complete reviewed record meets gate, not a publishing action', () => {
  assert.equal(publicationReadiness(complete()).ready, true);
  assert.deepEqual(validateInventory([complete()]), []);
});
test('missing language, bad score, failed critical check and false canonical prevent approval', () => {
  const record = complete();
  delete record.locales.zh;
  record.locales.ms.canonical = 'https://renovixhomeservices.my/en/example/';
  record.review.scores.originality = 0;
  record.review.criticalChecks.safety = false;
  const errors = publicationReadiness(record).errors.join('\n');
  assert.match(errors, /below 85/); assert.match(errors, /safety/); assert.match(errors, /zh needs/); assert.match(errors, /canonical/); assert.match(errors, /hreflang/);
  assert.ok(validateInventory([record]).length);
});
test('no fabricated metrics, duplicate IDs or indexed unpublished records', () => {
  const r = complete(); r.status = 'planned'; r.indexingStatus = 'indexed'; r.research.searchVolume = { value: 100, source: '', observedOn: '2026-12-09' };
  const errors = validateInventory([r, r]).join('\n');
  assert.match(errors, /duplicate id/); assert.match(errors, /only published/); assert.match(errors, /searchVolume/);
});
test('repeated titles with the same intent are rejected without claiming semantic deduplication', () => {
  const a = complete(), b = complete(); b.id = 'other-page'; b.title = '  GUIDE  ';
  assert.match(validateInventory([a, b]).join('\n'), /duplicate title and intent/);
  b.searchIntent = 'commercial';
  assert.doesNotMatch(validateInventory([a, b]).join('\n'), /duplicate title and intent/);
});
test('dashboard counts master topics separately and does not call drafts reviewed', () => {
  const r = complete(); r.status = 'planned'; r.locales.zh.reviewed = false;
  const result = summarize([r]);
  assert.equal(result.masters, 1); assert.equal(result.languages.zh.drafted, 1); assert.equal(result.languages.zh.reviewed, 0); assert.equal(result.indexed, 0);
});
