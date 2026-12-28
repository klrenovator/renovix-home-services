import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const path = 'data/blog/content/bathroom-rebuild-cost-guide.ts';
const tree = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true);
const article = tree.statements.find(ts.isVariableStatement).declarationList.declarations[0].initializer;
const prop = (object, key) => object.properties.find(item => item.name?.getText(tree) === key);

test('bathroom repair choices, schedule and structural concerns require assessment', () => {
  const terms = { en: ['structural damage', 'sound alone does not establish failure', 'whether testing is appropriate'], ms: ['struktur', 'bunyi sahaja tidak membuktikan kegagalan', 'kesesuaian ujian'], zh: ['结构损坏', '单凭声音不能证明失效', '测试是否合适'] };
  for (const [lang, [structural, sound, testing]] of Object.entries(terms)) {
    const copy = prop(article, lang).initializer;
    const sections = prop(copy, 'sections').initializer.elements;
    const blocks = index => prop(sections[index], 'blocks').initializer.elements;
    assert.ok(prop(blocks(2)[0], 'items').initializer.getText(tree).includes(structural), lang);
    assert.ok(prop(blocks(3)[1], 'rows').initializer.getText(tree).includes(sound), lang);
    assert.ok(prop(blocks(4)[0], 'text').initializer.text.includes(testing), lang);
    const pricing = blocks(1).filter(b => prop(b, 'type').initializer.text === 'pricing');
    assert.equal(pricing.length, 2, lang);
  }
});
