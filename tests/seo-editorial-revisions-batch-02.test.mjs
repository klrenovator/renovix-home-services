import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-02.json','utf8'));
test('gate review preserves earlier wording and updates all three source locales', () => {
  assert.equal(batch.revisions.length,6);
  for (const revision of batch.revisions) {
    const source = readFileSync(revision.sourceFile,'utf8');
    assert.ok(source.includes(revision.revisedText),revision.sourceFile);
    assert.ok(!source.includes(revision.previousText),revision.sourceFile);
  }
  for (const file of ['data/problem-content/welding.ts','data/problem-content/translations/ms/welding.ts','data/problem-content/translations/zh/welding.ts']) assert.equal(batch.revisions.filter(r => r.sourceFile === file).length,2);
});
