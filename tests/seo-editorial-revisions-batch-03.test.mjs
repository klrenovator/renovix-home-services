import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-03.json','utf8'));
test('condo approval edits retain original excerpts and revise all three languages', () => {
  assert.equal(batch.revisions.length,15);
  for (const revision of batch.revisions) {
    const source = readFileSync(revision.sourceFile,'utf8');
    assert.ok(source.includes(revision.revisedText));
    assert.ok(!source.includes(revision.previousText));
  }
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size,1);
  for(const language of ['en','ms','zh']) assert.match(readFileSync(batch.revisions[0].sourceFile,'utf8'),new RegExp(`\\n  ${language}: \\{`));
});
