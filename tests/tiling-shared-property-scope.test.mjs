import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

function variables(file) {
  const tree = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const declarations = {};
  function visit(node) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) declarations[node.name.text] = node.initializer;
    ts.forEachChild(node, visit);
  }
  visit(tree);
  return {tree, declarations};
}

test('shared tile property cards preserve six labels and qualify permissions, commercial access and warranties', () => {
  for (const [lang, name, management, operating, warranty, coverage] of [
    ['en','tilingPropertyTypes','building-management','operating hours','warranty','case by case'],
    ['ms','propertyTypes','pengurusan bangunan','waktu operasi','waranti','mengikut kes'],
    ['zh','propertyTypes','楼宇管理','营业时间','保修','按个案'],
  ]) {
    const file = lang === 'en' ? 'data/problem-content/tiling.ts' : `data/problem-content/translations/${lang}/tiling.ts`;
    const {tree, declarations} = variables(file);
    const items = declarations[name].elements;
    assert.equal(items.length, 6,lang);
    const note = (i) => items[i].properties.find(x=>x.name.getText(tree) === 'note').initializer.text;
    assert.ok(note(0).includes(management),lang);
    assert.ok(note(4).includes(operating),lang);
    assert.ok(note(5).includes(warranty),lang);
    assert.ok(declarations[lang === 'en' ? 'tilingAreasNote' : 'areasNote'].text.includes(coverage),lang);
    assert.ok(readFileSync(`i18n/${lang}.ts`, 'utf8').includes(coverage),lang);
  }
});
