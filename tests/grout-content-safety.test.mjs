import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

function parse(file) {
  const tree = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const prop = (object, key) => object.properties?.find(item => item.name?.getText(tree) === key);
  return { tree, prop };
}

test('grout guide treats leakage and waterproofing as assessment-specific', () => {
  const file = 'data/blog/content/regrout-silicone-maintenance.ts';
  const { tree, prop } = parse(file);
  const root = tree.statements.find(ts.isVariableStatement).declarationList.declarations[0].initializer;
  const words = { en: ['not a waterproofing system', 'several sources', 'not a fixed package'], ms: ['bukan sistem kalis air', 'beberapa punca', 'bukan pakej tetap'], zh: ['不是防水系统', '多种来源', '并非固定套餐'] };
  for (const [lang, [system, sources, price]] of Object.entries(words)) {
    const copy = prop(root, lang).initializer;
    assert.ok(prop(copy, 'answer').initializer.text.includes(system), lang);
    assert.ok(prop(prop(copy, 'faqs').initializer.elements[2], 'answer').initializer.text.includes(sources), lang);
    const blocks = prop(prop(copy, 'sections').initializer.elements[2], 'blocks').initializer.elements;
    assert.ok(prop(blocks[0], 'text').initializer.text.includes(price), lang);
    assert.deepEqual(prop(blocks[1], 'pricingIds').initializer.elements.map(e => e.text), ['handyman-grout-silicone']);
    assert.deepEqual(prop(blocks[3], 'pricingIds').initializer.elements.map(e => e.text), ['tiling-repair', 'waterproofing-bathroom-hack']);
  }
});

test('grout problem page does not promise grout provides waterproofing', () => {
  const data = { en: ['waterproofing system', 'written quotation'], ms: ['bukan sistem kalis air', 'sebut harga bertulis'], zh: ['不是防水系统', '书面报价'] };
  for (const [lang, [system, quote]] of Object.entries(data)) {
    const file = lang === 'en' ? 'data/problem-content/tiling.ts' : `data/problem-content/translations/${lang}/tiling.ts`;
    const { tree, prop } = parse(file);
    let target;
    function visit(node) {
      if (ts.isObjectLiteralExpression(node) && prop(node, 'slug')?.initializer?.text === 'tile-grout-problems') target = node;
      if (ts.isPropertyAssignment(node) && node.name.getText(tree) === '"tile-grout-problems"') target = node.initializer;
      ts.forEachChild(node, visit);
    }
    visit(tree);
    assert.ok(target, lang);
    assert.ok(prop(target, 'whatItMeans').initializer.elements[0].text.includes(system), lang);
    assert.ok(prop(target, 'relatedServiceNote').initializer.text.includes(quote), lang);
    assert.ok(prop(prop(target, 'faqs').initializer.elements[3], 'answer').initializer.text.includes(system), lang);
  }
});
