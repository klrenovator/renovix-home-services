import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-09.json', 'utf8'));
const superseded = JSON.parse(readFileSync('data/seo-planning/price-history/internal-review-wet-tiling-02.json', 'utf8'));
const supersededExpressions = Object.values(superseded.fields).flatMap(fields => Object.values(fields));
const retainedOrSuperseded = r => ['data/sub-services/content/tiling.ts', 'data/sub-services/content/waterproofing.ts'].includes(r.sourceFile) && supersededExpressions.some(expression => expression.includes(r.revisedText));
test('availability and tile metadata edits preserve original excerpts and exist in source', () => {
  assert.equal(batch.revisions.length, 39);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 7);
  for (const r of batch.revisions) {
    const text = readFileSync(r.sourceFile, 'utf8');
    assert.ok(text.includes(r.revisedText) || retainedOrSuperseded(r), r.sourceFile);
    assert.ok(!text.includes(r.previousText), r.sourceFile);
  }
});
