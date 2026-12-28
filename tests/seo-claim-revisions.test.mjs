import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const history = JSON.parse(readFileSync('data/seo-planning/claim-revision-history.json', 'utf8'));
const queue = JSON.parse(readFileSync('data/seo-planning/claim-review.json', 'utf8'));
const ceilingHistory = JSON.parse(readFileSync('data/seo-planning/price-history/internal-review-blog-ceiling-safety-01.json', 'utf8'));
const ceilingPrior = Object.values(ceilingHistory.fields).flatMap(fields => Object.values(fields));
const handymanHistory = JSON.parse(readFileSync('data/seo-planning/price-history/internal-review-handyman-pillar-02.json', 'utf8'));
const handymanPrior = Object.values(handymanHistory.fields).flatMap(fields => Object.values(fields));

test('localized revisions preserve history, replace source text and remain pending review', () => {
  assert.equal(history.revisions.length, 29);
  for (const revision of history.revisions) {
    const source = readFileSync(revision.sourceFile, 'utf8');
    const superseded = (revision.sourceFile === 'data/blog/content/ceiling-stain-vs-active-leak.ts' && ceilingPrior.some(value => value.includes(revision.revisedText))) || (revision.sourceFile === 'data/service-content/translations/ms/handyman.ts' && handymanPrior.some(value => value.includes(revision.revisedText)));
    assert.ok(source.includes(revision.revisedText) || superseded, revision.id);
    assert.ok(!source.includes(revision.previousText), revision.id);
    const claim = queue.claims.find(item => item.id === revision.id);
    assert.equal(claim?.status, 'pending', revision.id);
    assert.ok(claim && source.includes(claim.excerpt), revision.id);
    if (!superseded) assert.equal(claim.excerpt, revision.revisedText, revision.id);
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
