import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const file = 'data/blog/content/house-painting-cost-by-property-type.ts';
const text = readFileSync(file, 'utf8');
const tree = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
const prop = (object, key) => object.properties.find(item => item.name?.getText(tree) === key);
let article;
function visit(node) {
  if (ts.isObjectLiteralExpression(node) && prop(node, 'slug')?.initializer.text === 'house-painting-cost-by-property-type') article = node;
  ts.forEachChild(node, visit);
}
visit(tree);

test('painting guide preserves catalogue price references and quote-specific scope in each language', () => {
  const expected = { en: ['not an approved combined package', 'quotation'], ms: ['bukan pakej gabungan yang diluluskan', 'sebut harga'], zh: ['并非已批准的组合套餐', '报价'] };
  for (const [lang, markers] of Object.entries(expected)) {
    const copy = prop(article, lang).initializer;
    const answer = prop(copy, 'answer').initializer.text;
    for (const marker of markers) assert.ok(answer.includes(marker), `${lang}: ${marker}`);
    const blocks = prop(prop(copy, 'sections').initializer.elements[0], 'blocks').initializer.elements;
    const ids = blocks.filter(block => prop(block, 'type').initializer.text === 'pricing').flatMap(block => prop(block, 'pricingIds').initializer.elements.map(id => id.text));
    assert.deepEqual(ids, ['painting-full-house', 'painting-interior', 'painting-exterior', 'painting-touchup-repair']);
    const faq = prop(copy, 'faqs').initializer.elements;
    assert.ok(prop(faq[1], 'answer').initializer.text.includes(markers[1]));
    assert.ok(prop(faq[3], 'answer').initializer.text.includes(markers[1]));
  }
});

test('painting property examples avoid promising scope and structural issues require assessment', () => {
  for (const [lang, marker] of Object.entries({ en: 'not included scopes', ms: 'bukan skop yang dijamin termasuk', zh: '不代表已包含的工作' })) {
    const copy = prop(article, lang).initializer;
    const sections = prop(copy, 'sections').initializer.elements;
    const blocks = index => prop(sections[index], 'blocks').initializer.elements;
    assert.ok(prop(blocks(1)[0], 'text').initializer.text.includes(marker));
    const steps = prop(blocks(2)[1], 'items').initializer.elements;
    const safety = prop(steps[2], 'description').initializer.text;
    assert.ok(safety.includes({ en: 'professional assessment', ms: 'penilaian profesional', zh: '专业人员评估' }[lang]));
  }
  const history = JSON.parse(readFileSync('data/seo-planning/price-history/internal-review-blog-painting-01.json', 'utf8'));
  assert.ok(history.fields.en['sections.1.rows']);
  assert.ok(history.fields.ms['faqs.1.answer']);
  assert.ok(history.fields.zh['sections.2.steps.2']);
});
