import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-12.json', 'utf8'));
test('localized photo-quote copy preserves earlier wording and presents new text', () => {
  assert.equal(batch.revisions.length, 21);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    const block = source.slice(source.indexOf('\n  photoQuote: {'), source.indexOf('\n  },', source.indexOf('\n  photoQuote: {')));
    assert.ok(block.includes(r.revisedText), r.sourceFile);
    assert.ok(!block.includes(r.previousText), r.sourceFile);
  }
});
