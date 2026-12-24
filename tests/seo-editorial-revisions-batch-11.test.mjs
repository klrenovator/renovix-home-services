import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const batch = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-11.json', 'utf8'));
test('electrical safety revisions preserve source history', () => {
  assert.equal(batch.revisions.length, 61);
  assert.equal(new Set(batch.revisions.map(r => r.sourceFile)).size, 8);
  for (const r of batch.revisions) {
    const source = readFileSync(r.sourceFile, 'utf8');
    assert.ok(source.includes(r.revisedText), r.sourceFile);
    assert.ok(!source.includes(r.previousText), r.sourceFile);
  }
});
test('selected troubleshooting sources do not instruct appliance-by-appliance reset', () => {
  for (const path of ['data/sub-services/content/electrical.ts', 'data/blog/content/old-house-wiring-warning-signs.ts']) {
    const source = readFileSync(path, 'utf8');
    for (const unsafe of [/unplug everything on that circuit/i, /reset, then reconnect one appliance/i, /cabut semua peralatan pada litar itu, reset/i, /拔掉该回路上所有电器，复位/]) assert.doesNotMatch(source, unsafe, path);
  }
});
