import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

for (const [number, expected] of [[20, 64], [21, 6]]) {
  test(`batch ${number} preserves previous text and updates all three source locales`, () => {
    const batch = JSON.parse(readFileSync(`data/seo-planning/editorial-revisions-batch-${number}.json`, 'utf8'));
    assert.equal(batch.revisions.length, expected);
    assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 3);
    for (const r of batch.revisions) {
      const source = readFileSync(r.sourceFile, 'utf8');
      let block = source;
      if (number === 20) {
        const translated = r.sourceFile.includes('/translations/');
        const start = source.indexOf(translated ? '"water-damaged-ceiling": {' : 'slug: "water-damaged-ceiling"');
        const end = source.indexOf(translated ? '"ceiling-stains": {' : 'slug: "ceiling-stains"', start);
        assert.ok(start >= 0 && end > start, r.sourceFile);
        block = source.slice(start, end);
      }
      assert.ok(block.includes(`"${r.revisedText}"`), r.sourceFile);
      assert.ok(!block.includes(`"${r.previousText}"`), r.sourceFile);
    }
  });
}
