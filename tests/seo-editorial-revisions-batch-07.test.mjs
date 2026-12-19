import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-07.json', 'utf8'));
test('tile diagnosis changes preserve previous text and appear in sources', () => {
  assert.equal(batch.revisions.length, 33);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 4);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    assert.ok(source.includes(r.revisedText), r.sourceFile);
    assert.ok(!source.includes(r.previousText), r.sourceFile);
  }
});
