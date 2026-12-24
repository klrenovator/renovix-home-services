import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-17.json', 'utf8'));
test('water-stain edits retain original text and revise the selected sections in three languages', () => {
  assert.equal(batch.revisions.length, 63);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    const start = source.indexOf(r.sourceFile.includes('/translations/') ? '"water-stains": {' : 'slug: "water-stains"');
    assert.ok(start >= 0, r.sourceFile);
    const block = source.slice(start);
    assert.ok(block.includes(`"${r.revisedText}"`), r.sourceFile);
    assert.ok(!block.includes(`"${r.previousText}"`), r.sourceFile);
  }
});
