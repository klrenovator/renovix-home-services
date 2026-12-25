import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-22.json', 'utf8'));
test('cracked-ceiling edits preserve previous text and revise the three localized sections', () => {
  assert.equal(batch.revisions.length, 56);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    const translated = r.sourceFile.includes('/translations/');
    const start = source.indexOf(translated ? '"cracked-ceiling": {' : 'slug: "cracked-ceiling"');
    const end = source.indexOf(translated ? '"sagging-ceiling": {' : 'slug: "sagging-ceiling"', start);
    assert.ok(start >= 0 && end > start, r.sourceFile);
    const block = source.slice(start, end);
    assert.ok(block.includes(`"${r.revisedText}"`), r.sourceFile);
    assert.ok(!block.includes(`"${r.previousText}"`), r.sourceFile);
  }
});
