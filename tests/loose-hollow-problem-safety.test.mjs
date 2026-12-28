import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
function page(lang, slug) {
  const file = lang === 'en' ? 'data/problem-content/tiling.ts' : `data/problem-content/translations/${lang}/tiling.ts`;
  const tree = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const prop = (o, k) => o.properties?.find(x => x.name?.getText(tree) === k);
  let target;
  function visit(n) {
    if (ts.isObjectLiteralExpression(n) && prop(n, 'slug')?.initializer?.text === slug) target = n;
    if (ts.isPropertyAssignment(n) && n.name.getText(tree) === JSON.stringify(slug)) target = n.initializer;
    ts.forEachChild(n, visit);
  }
  visit(tree); assert.ok(target, `${lang}/${slug}`); return { target, prop };
}
test('loose and hollow tiles: assessment, quotation and case-by-case coverage in each language', () => {
  for (const [lang, quote, area, sound] of [['en','written quotation','case by case','sound alone'],['ms','sebut harga bertulis','mengikut kes','bunyi sahaja'],['zh','书面报价','按个案','声音']]) {
    for (const slug of ['loose-tile-repair','hollow-tile-problems']) {
      const { target, prop } = page(lang,slug);
      assert.ok(prop(target,'relatedServiceNote').initializer.text.includes(quote), `${lang}/${slug} quotation`);
      assert.ok(prop(target,'areasNote').initializer.text.includes(area), `${lang}/${slug} coverage`);
      const meanings = prop(target,'whatItMeans').initializer.elements.map(x=>x.text).join(' ');
      assert.ok(meanings.toLowerCase().includes(sound), `${lang}/${slug} sound`);
    }
  }
});
