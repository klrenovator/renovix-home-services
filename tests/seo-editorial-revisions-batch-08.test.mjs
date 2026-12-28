import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const history = JSON.parse(readFileSync('data/seo-planning/price-history/internal-review-problem-loose-hollow-01.json', 'utf8'));
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-08.json', 'utf8'));
test('hollow-tile process corrections retain originals in all three source languages', () => {
  assert.equal(batch.revisions.length, 39);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    if (!source.includes(r.revisedText)) {
      const lang = r.sourceFile.includes('/translations/ms/') ? 'ms' : r.sourceFile.includes('/translations/zh/') ? 'zh' : 'en';
      assert.ok(history.fields['hollow-tile-problems'][lang].relatedServiceNote.includes(r.revisedText), r.sourceFile);
    }
    assert.ok(!source.includes(r.previousText), r.sourceFile);
  }
});
