import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const registry=readFileSync('data/blog/index.ts','utf8');
for(const [slug,entry] of [['ceramic-vs-porcelain-tiles','ceramicPorcelainTileComparison'],['epoxy-vs-cement-grout','epoxyCementGroutComparison']]) {
  const s=readFileSync(`data/blog/content/${slug}.ts`,'utf8');
  test(`${slug} has three complete language blocks and no fixed prices`,()=>{
    assert.ok(registry.includes(entry));
    for(const lang of ['en','ms','zh']) assert.match(s,new RegExp(`^  ${lang}: \\{`,'m'));
    assert.doesNotMatch(s,/\b(?:RM|MYR)\s*\d/i);
    assert.match(s,/waterproofing system/i);
    assert.match(s,/sistem kalis air/i);
    assert.match(s,/防水系统/);
  });
}
