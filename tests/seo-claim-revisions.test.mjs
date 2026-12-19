import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const history = JSON.parse(readFileSync('data/seo-planning/claim-revision-history.json', 'utf8'));
const queue = JSON.parse(readFileSync('data/seo-planning/claim-review.json', 'utf8'));

test('localized revisions preserve history, replace source text and remain pending review', () => {
  assert.equal(history.revisions.length, 29);
  for (const revision of history.revisions) {
    const source = readFileSync(revision.sourceFile, 'utf8');
    assert.ok(source.includes(revision.revisedText), revision.id);
    assert.ok(!source.includes(revision.previousText), revision.id);
    const claim = queue.claims.find(item => item.id === revision.id);
    assert.equal(claim?.status, 'pending', revision.id);
    assert.equal(claim?.excerpt, revision.revisedText, revision.id);
  }
});


test('related contextual corrections retain their originals', () => {
  assert.ok(history.relatedRevisions.length > 0);
  for (const revision of history.relatedRevisions) {
    const source = readFileSync(revision.sourceFile, 'utf8');
    assert.ok(source.includes(revision.revisedText));
    assert.ok(!source.includes(revision.previousText));
  }
});
