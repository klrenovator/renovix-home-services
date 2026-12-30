import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { reviewedUrgencyLine, validateUrgencyReviewManifest } from '../lib/qa/reviewed-urgency.mjs';

const hash = (text) => createHash('sha256').update(text, 'utf8').digest('hex');
const source = '"For urgent issues, contact emergency services immediately."\n';
const manifest = {
  version: 1,
  review: 'Assistant source-context triage; not independent verification.',
  allowedReasons: ['safety-or-neutral-context', 'owner-scoped-emergency-plumbing', 'owner-scoped-emergency-terms'],
  files: {
    'data/problem-content/sample.ts': {
      sha256: hash(source),
      lines: [{ text: source.trim(), reason: 'safety-or-neutral-context' }],
    },
  },
};

test('exact reviewed source line passes only while its whole file hash matches', () => {
  assert.equal(validateUrgencyReviewManifest(manifest), true);
  assert.equal(reviewedUrgencyLine('data/problem-content/sample.ts', source, source.trim(), manifest), true);
  assert.equal(reviewedUrgencyLine('data/problem-content/sample.ts', source + '\n', source.trim(), manifest), false);
  assert.equal(reviewedUrgencyLine('data/problem-content/sample.ts', source, 'contact emergency services', manifest), false);
  assert.equal(reviewedUrgencyLine('data/problem-content/other.ts', source, source.trim(), manifest), false);
});

test('malformed manifests never grant review coverage', () => {
  const bad = [
    null,
    { ...manifest, version: 2 },
    { ...manifest, review: '' },
    { ...manifest, allowedReasons: ['safety-or-neutral-context'] },
    { ...manifest, allowedReasons: ['unknown-reason', 'owner-scoped-emergency-plumbing', 'owner-scoped-emergency-terms'] },
    { ...manifest, files: {} },
    { ...manifest, files: { '../outside.ts': manifest.files['data/problem-content/sample.ts'] } },
    { ...manifest, files: { '/absolute.ts': manifest.files['data/problem-content/sample.ts'] } },
    { ...manifest, files: { 'data/problem-content/sample.ts': { sha256: 'not-a-hash', lines: [{ text: 'x', reason: 'safety-or-neutral-context' }] } } },
    { ...manifest, files: { 'data/problem-content/sample.ts': { sha256: hash(source), lines: [] } } },
    { ...manifest, files: { 'data/problem-content/sample.ts': { sha256: hash(source), lines: [{ text: 'x', reason: 'unapproved-reason' }] } } },
    { ...manifest, files: { 'data/problem-content/sample.ts': { sha256: hash(source), lines: [{ text: '  padded  ', reason: 'safety-or-neutral-context' }] } } },
    { ...manifest, files: { 'data/problem-content/sample.ts': { sha256: hash(source), lines: [{ text: 'x', reason: 'safety-or-neutral-context' }, { text: 'x', reason: 'owner-scoped-emergency-terms' }] } } },
  ];
  for (const candidate of bad) {
    assert.equal(validateUrgencyReviewManifest(candidate), false, JSON.stringify(candidate));
    assert.equal(reviewedUrgencyLine('data/problem-content/sample.ts', source, source.trim(), candidate), false);
  }
});
