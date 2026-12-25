import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-19.json', 'utf8'));
function getSection(path) {
  const source = readFileSync(path, 'utf8');
  const translated = path.includes('/translations/');
  const start = source.indexOf(translated ? '"sagging-ceiling": {' : 'slug: "sagging-ceiling"');
  const end = source.indexOf(translated ? '"water-damaged-ceiling": {' : 'slug: "water-damaged-ceiling"', start);
  assert.ok(start >= 0 && end > start, path);
  return source.slice(start, end);
}
test('sagging-ceiling edits preserve original text and revise the three localized sections', () => {
  assert.equal(batch.revisions.length, 62);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
  for (const r of batch.revisions) {
    const block = getSection(r.sourceFile);
    assert.ok(block.includes(`"${r.revisedText}"`), r.sourceFile);
    assert.ok(!block.includes(`"${r.previousText}"`), r.sourceFile);
  }
});
test('previous Malay and Chinese instructions to move belongings are removed', () => {
  assert.ok(!getSection('data/problem-content/translations/ms/ceiling.ts').includes('alihkan barang sehingga ia diperiksa'));
  assert.ok(!getSection('data/problem-content/translations/zh/ceiling.ts').includes('并把物品移开'));
});
