import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-18.json', 'utf8'));
test('mould-guide revisions preserve old copy and update the targeted EN/MS/ZH sections', () => {
  assert.equal(batch.revisions.length, 65);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    const translated = r.sourceFile.includes('/translations/');
    const start = source.indexOf(translated ? '"mouldy-walls": {' : 'slug: "mouldy-walls"');
    const end = source.indexOf(translated ? '"faded-paint": {' : 'slug: "faded-paint"', start);
    assert.ok(start >= 0 && end > start, r.sourceFile);
    const block = source.slice(start, end);
    assert.ok(block.includes(`"${r.revisedText}"`), r.sourceFile);
    assert.ok(!block.includes(`"${r.previousText}"`), r.sourceFile);
  }
});
