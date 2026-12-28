import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

function load(lang, slug) {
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
  return { target, prop };
}

test('wet-area tile pages do not imply tile or grout is a waterproofing system', () => {
  for (const slug of ['bathroom-tile-problems', 'water-seepage-through-tiles']) {
    for (const [lang, marker] of Object.entries({ en: 'not a waterproofing system', ms: 'bukan sistem kalis air', zh: '不是防水系统' })) {
      const { target, prop } = load(lang, slug);
      assert.ok(prop(target, 'whatItMeans').initializer.elements[1].text.includes(marker), `${lang}/${slug}`);
      assert.ok(prop(target, 'relatedServiceNote').initializer.text.includes({ en: 'written quotation', ms: 'sebut harga bertulis', zh: '书面报价' }[lang]));
      assert.ok(prop(target, 'areasNote').initializer.text.includes({ en: 'case by case', ms: 'mengikut kes', zh: '按个案' }[lang]));
    }
  }
});

test('wet-area tile guides require assessment before determining structure or liability', () => {
  for (const [lang, structural, liability] of [['en', 'professional assessment', 'does not determine liability'], ['ms', 'penilaian profesional', 'tidak menentukan liabiliti'], ['zh', '专业人员评估', '不能确定法律责任']]) {
    const { target, prop } = load(lang, 'water-seepage-through-tiles');
    assert.ok(prop(target, 'commonCauses').initializer.elements[5].text.includes(structural), lang);
    assert.ok(prop(prop(target, 'faqs').initializer.elements[4], 'answer').initializer.text.includes(liability), lang);
  }
});
