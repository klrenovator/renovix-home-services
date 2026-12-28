import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const file = 'data/blog/content/flooring-subfloor-preparation.ts';
const tree = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
const article = tree.statements.find(ts.isVariableStatement).declarationList.declarations[0].initializer;
const prop = (object, key) => object.properties.find(item => item.name?.getText(tree) === key);

test('flooring guide qualifies preparation, hollow sounds and quotation scope in EN/MS/ZH', () => {
  const markers = { en: ['written quotation', 'does not by itself prove'], ms: ['sebut harga bertulis', 'tidak membuktikan kecacatan'], zh: ['书面报价', '不能证明缺陷'] };
  for (const [lang, [quote, sound]] of Object.entries(markers)) {
    const copy = prop(article, lang).initializer;
    assert.ok(prop(copy, 'answer').initializer.text.includes(quote), lang);
    assert.ok(prop(prop(copy, 'faqs').initializer.elements[3], 'answer').initializer.text.includes(sound), lang);
    const section = prop(copy, 'sections').initializer.elements[2];
    const pricing = prop(section, 'blocks').initializer.elements[1];
    assert.deepEqual(prop(pricing, 'pricingIds').initializer.elements.map(id => id.text), ['flooring-hacking', 'flooring-spc', 'flooring-vinyl', 'flooring-laminate']);
  }
});

test('flooring guide preserves former source and does not assert a universal warranty exclusion', () => {
  const history = JSON.parse(readFileSync('data/seo-planning/price-history/internal-review-blog-flooring-01.json', 'utf8'));
  for (const lang of ['en', 'ms', 'zh']) assert.ok(history.fields[lang]['section0.items']);
  assert.doesNotMatch(readFileSync(file, 'utf8'), /warranty-ending mistake|kesilapan yang menamatkan jaminan|让质保失效的错误/);
});
