import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const path = 'data/blog/content/ceiling-stain-vs-active-leak.ts';
const text = readFileSync(path, 'utf8');
const tree = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
const root = tree.statements.find(ts.isVariableStatement).declarationList.declarations[0].initializer;
const prop = (node, key) => node.properties.find(p => p.name?.getText(tree) === key);

test('ceiling guide asks for safe observation and does not diagnose from appearance', () => {
  const markers = { en: ['cannot confirm', 'Do not touch'], ms: ['tidak dapat mengesahkan', 'Jangan sentuh'], zh: ['不能确定', '不要触摸'] };
  for (const [lang, [uncertain, noTouch]] of Object.entries(markers)) {
    const copy = prop(root, lang).initializer;
    assert.ok(prop(copy, 'answer').initializer.text.includes(uncertain), lang);
    const sections = prop(copy, 'sections').initializer.elements;
    const stepBlock = prop(sections[0], 'blocks').initializer.elements[0];
    assert.ok(prop(prop(stepBlock, 'items').initializer.elements[2], 'description').initializer.text.includes(noTouch), lang);
    const safetyFaq = prop(prop(copy, 'faqs').initializer.elements[3], 'answer').initializer.text;
    assert.match(safetyFaq, { en: /electrical/, ms: /elektrik/, zh: /电气/ }[lang]);
  }
});

test('ceiling guide retains distinct catalogue prices and quotation qualification', () => {
  for (const [lang, marker] of Object.entries({ en: 'not a combined package', ms: 'bukan pakej gabungan', zh: '并非组合套餐' })) {
    const copy = prop(root, lang).initializer;
    const section = prop(copy, 'sections').initializer.elements[3];
    const blocks = prop(section, 'blocks').initializer.elements;
    assert.ok(prop(blocks[0], 'text').initializer.text.includes(marker));
    assert.deepEqual(prop(blocks[1], 'pricingIds').initializer.elements.map(e => e.text), ['plumbing-callout', 'waterproofing-pu-injection', 'plumbing-hidden-leak', 'ceiling-repair']);
  }
});
