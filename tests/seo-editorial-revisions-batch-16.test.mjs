import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-16.json', 'utf8'));
function section(path) {
  const source = readFileSync(path, 'utf8');
  const translated = path.includes('/translations/');
  const start = source.indexOf(translated ? '"damp-walls": {' : 'slug: "damp-walls"');
  const end = source.indexOf(translated ? '"water-stains": {' : 'slug: "water-stains"', start);
  assert.ok(start >= 0 && end > start, path);
  return source.slice(start, end);
}
test('damp-wall changes preserve earlier copy and update all three localized sections', () => {
  assert.equal(batch.revisions.length, 66);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
  for (const r of batch.revisions) {
    const block = section(r.sourceFile);
    assert.ok(block.includes(`"${r.revisedText}"`), r.sourceFile);
    assert.ok(!block.includes(`"${r.previousText}"`), r.sourceFile);
  }
});
test('Malay and Chinese guides include the no-permanent-guarantee question', () => {
  for (const [language, question] of [['ms', 'Bolehkah dinding lembap dibaiki secara kekal?'], ['zh', '墙体潮湿能永久修好吗？']]) {
    assert.ok(section(`data/problem-content/translations/${language}/waterproofing.ts`).includes(question));
  }
});
