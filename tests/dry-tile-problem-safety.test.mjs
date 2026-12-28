import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

function getPage(lang, slug) {
  const file = lang === 'en' ? 'data/problem-content/tiling.ts' : `data/problem-content/translations/${lang}/tiling.ts`;
  const tree = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const prop = (node, key) => node.properties?.find(item => item.name?.getText(tree) === key);
  let target;
  function visit(node) {
    if (ts.isObjectLiteralExpression(node) && prop(node, 'slug')?.initializer?.text === slug) target = node;
    if (ts.isPropertyAssignment(node) && node.name.getText(tree) === JSON.stringify(slug)) target = node.initializer;
    ts.forEachChild(node, visit);
  }
  visit(tree);
  assert.ok(target, `${lang}/${slug}`);
  return { target, prop, tree };
}

test('broken and cracked tile pages preserve distinct intent and quote-specific scope', () => {
  for (const [lang, quote, area] of [['en', 'written quotation', 'case by case'], ['ms', 'sebut harga bertulis', 'mengikut kes'], ['zh', '书面报价', '按个案']]) {
    const a = getPage(lang, 'broken-tile-repair'), b = getPage(lang, 'cracked-tile-repair');
    assert.notEqual(a.prop(a.target, 'metaDescription').initializer.text, b.prop(b.target, 'metaDescription').initializer.text, lang);
    assert.notEqual(a.prop(a.target, 'commonCauses').initializer.getText(a.tree), b.prop(b.target, 'commonCauses').initializer.getText(b.tree), lang);
    for (const { target, prop } of [a, b]) {
      assert.ok(prop(target, 'relatedServiceNote').initializer.text.includes(quote), lang);
      assert.ok(prop(target, 'areasNote').initializer.text.includes(area), lang);
    }
  }
});

test('tile damage pages qualify matching and suspected structural movement', () => {
  for (const [lang, match, structure, sound] of [['en', 'not be available', 'professional', 'Sound alone does not prove failure'], ['ms', 'mungkin tidak tersedia', 'profesional', 'Bunyi sahaja tidak membuktikan kegagalan'], ['zh', '无法完全匹配', '专业人员', '单凭声音不能证明失效']]) {
    const b = getPage(lang, 'broken-tile-repair'), c = getPage(lang, 'cracked-tile-repair');
    assert.ok(b.prop(b.prop(b.target, 'faqs').initializer.elements[2], 'answer').initializer.text.includes(match), lang);
    assert.ok(b.prop(b.prop(b.target, 'processSteps').initializer.elements[0], 'description').initializer.text.includes(sound), lang);
    assert.ok(c.prop(c.prop(c.target, 'faqs').initializer.elements[2], 'answer').initializer.text.includes(structure), lang);
  }
});
