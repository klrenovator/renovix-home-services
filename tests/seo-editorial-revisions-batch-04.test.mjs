import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-04.json','utf8'));
test('handyman edits retain earlier wording in history and appear in source', () => {
  assert.equal(batch.revisions.length,10);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile,'utf8');
    assert.ok(source.includes(r.revisedText),r.sourceFile);
    assert.ok(!source.includes(r.previousText),r.sourceFile);
  }
});
test('rental and office additions are present in all three language sources', () => {
  assert.equal(batch.additions.length,3);
  for (const r of batch.additions) assert.ok(readFileSync(r.sourceFile,'utf8').includes(r.insertedText),r.sourceFile);
});
