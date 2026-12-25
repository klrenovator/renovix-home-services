import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
for (const [number, expected, slug, next] of [[23, 59, 'ceiling-stains', 'old-plaster-ceiling'], [24, 71, 'old-plaster-ceiling', null]]) {
  test(`batch ${number} preserves previous copy and updates the selected EN/MS/ZH sections`, () => {
    const batch = JSON.parse(readFileSync(`data/seo-planning/editorial-revisions-batch-${number}.json`, 'utf8'));
    assert.equal(batch.revisions.length, expected);
    assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
    for (const r of batch.revisions) {
      const source = readFileSync(r.sourceFile, 'utf8');
      const translated = r.sourceFile.includes('/translations/');
      const start = source.indexOf(translated ? `"${slug}": {` : `slug: "${slug}"`);
      const end = next ? source.indexOf(translated ? `"${next}": {` : `slug: "${next}"`, start) : source.length;
      assert.ok(start >= 0 && end > start, r.sourceFile);
      const block = source.slice(start, end);
      assert.ok(block.includes(`"${r.revisedText}"`), r.sourceFile);
      assert.ok(!block.includes(`"${r.previousText}"`), r.sourceFile);
    }
  });
}
