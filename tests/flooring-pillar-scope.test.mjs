import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

function load(lang) {
  const file = lang === 'en' ? 'data/service-content/flooring.ts' : `data/service-content/translations/${lang}/flooring.ts`;
  const tree = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const root = tree.statements.find(ts.isVariableStatement).declarationList.declarations[0].initializer;
  return { root, prop: (node, key) => node.properties.find(item => item.name?.getText(tree) === key) };
}

test('flooring pillar qualifies wet areas and underlay in all languages', () => {
  const markers = { en: ['does not replace', 'manufacturer', 'quotation'], ms: ['tidak menggantikan', 'pengilang', 'sebut harga'], zh: ['不能替代', '厂家', '报价'] };
  for (const [lang, [wet, maker, quote]] of Object.entries(markers)) {
    const { root, prop } = load(lang);
    const faqs = prop(root, 'faqs').initializer.elements;
    const offset = lang === 'en' ? 1 : 0;
    const underlay = prop(faqs[offset + 2], 'answer').initializer.text;
    const wetArea = prop(faqs[offset + 3], 'answer').initializer.text;
    assert.ok(underlay.includes(maker) && underlay.includes(quote), lang);
    assert.ok(wetArea.includes(wet), lang);
    const coverage = prop(root, 'areasNote').initializer.text;
    assert.ok(coverage.includes({ en: 'case by case', ms: 'mengikut kes', zh: '按个案' }[lang]), lang);
  }
});

test('flooring scope and timings are quote and project specific', () => {
  for (const lang of ['en', 'ms', 'zh']) {
    const { root, prop } = load(lang);
    const duration = prop(root, 'duration').initializer;
    const items = prop(duration, 'items').initializer.elements;
    for (const item of items) assert.doesNotMatch(prop(item, 'value').initializer.text, /\d/);
    const includes = prop(root, 'includes').initializer.elements.map(node => node.text).join(' ');
    assert.doesNotMatch(includes, /5–10%|5-10%/);
    assert.match(prop(prop(root, 'answerFirst').initializer.elements[3], 'answer').initializer.text, { en: /project-specific/, ms: /projek/, zh: /具体项目/ }[lang]);
  }
});
