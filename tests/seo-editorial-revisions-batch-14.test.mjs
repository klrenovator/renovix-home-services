import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-14.json', 'utf8'));
test('selected electrical-page follow-up edits retain earlier text and replace it in all three languages', () => {
  assert.equal(batch.revisions.length, 48);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    assert.ok(source.includes(r.revisedText), r.sourceFile);
    assert.ok(!source.includes(r.previousText), r.sourceFile);
  }
});
