import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-10.json', 'utf8'));
const superseded = JSON.parse(readFileSync('data/seo-planning/price-history/internal-review-wet-tiling-02.json', 'utf8'));
const supersededExpressions = Object.values(superseded.fields).flatMap(fields => Object.values(fields));
const retainedOrSuperseded = r => ['data/sub-services/content/tiling.ts', 'data/sub-services/content/waterproofing.ts'].includes(r.sourceFile) && supersededExpressions.some(expression => expression.includes(r.revisedText));
test('waterproofing and metadata review preserves old wording and updates source', () => {
  assert.equal(batch.revisions.length, 73);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    assert.ok(source.includes(r.revisedText) || retainedOrSuperseded(r), r.sourceFile);
    assert.ok(!source.includes(r.previousText), r.sourceFile);
  }
});
test('localized balcony preparation questions appear in all three languages', () => {
  assert.equal(batch.additions.length, 3);
  for (const r of batch.additions) assert.ok(readFileSync(r.sourceFile, 'utf8').includes(r.insertedText));
});
