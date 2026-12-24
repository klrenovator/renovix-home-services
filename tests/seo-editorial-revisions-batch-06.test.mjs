import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-06.json', 'utf8'));
test('tiling revisions preserve original excerpts and replace source text', () => {
  assert.equal(batch.revisions.length, 16);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    assert.ok(source.includes(r.revisedText), r.sourceFile);
    assert.ok(!source.includes(r.previousText), r.sourceFile);
  }
});
test('three localized tile selection additions are present', () => {
  assert.equal(batch.additions.length, 3);
  for (const r of batch.additions) assert.ok(readFileSync(r.sourceFile, 'utf8').includes(r.insertedText), r.sourceFile);
});
