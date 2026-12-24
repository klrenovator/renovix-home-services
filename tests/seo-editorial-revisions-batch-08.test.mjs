import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-08.json', 'utf8'));
test('hollow-tile process corrections retain originals in all three source languages', () => {
  assert.equal(batch.revisions.length, 39);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    assert.ok(source.includes(r.revisedText), r.sourceFile);
    assert.ok(!source.includes(r.previousText), r.sourceFile);
  }
});
