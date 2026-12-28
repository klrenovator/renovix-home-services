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
  visit(tree); assert.ok(target, `${lang}/${slug}`); return { target, prop, tree };
}
test('uneven and kitchen tile pages distinguish intended floor fall and safe appliance access', () => {
  for (const [lang, fall, access, quote, area] of [
    ['en','Lippage and drainage fall are different','qualified personnel','written quotation','case by case'],
    ['ms','Lippage dan cerun saliran ialah perkara berbeza','personel berkelayakan','sebut harga bertulis','mengikut kes'],
    ['zh','砖边高低差和排水坡度不同','适当资格的人员','书面报价','按个案'],
  ]) {
    const uneven = page(lang,'uneven-tiles'), kitchen = page(lang,'kitchen-tile-problems');
    assert.ok(uneven.prop(uneven.target,'whatItMeans').initializer.getText(uneven.tree).includes(fall),lang);
    assert.ok(kitchen.prop(kitchen.target,'processSteps').initializer.getText(kitchen.tree).includes(access),lang);
    for (const {target,prop} of [uneven,kitchen]) {
      assert.ok(prop(target,'areasNote').initializer.text.includes(area),lang);
      assert.ok(prop(target,'relatedServiceNote').initializer.text.includes(quote),lang);
    }
    assert.notEqual(uneven.prop(uneven.target,'metaDescription').initializer.text,kitchen.prop(kitchen.target,'metaDescription').initializer.text,lang);
  }
});
