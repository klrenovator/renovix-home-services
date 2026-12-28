import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const path = 'data/blog/content/waterproofing-systems-compared.ts';
const tree = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true);
const article = tree.statements.find(ts.isVariableStatement).declarationList.declarations[0].initializer;
const prop = (object, key) => object.properties.find(item => item.name?.getText(tree) === key);

test('waterproofing systems require assessed product suitability, testing and scope', () => {
  const markers = { en: ['no universal system', 'does not guarantee future performance', 'open flame'], ms: ['Tiada satu sistem', 'tidak menjamin prestasi masa hadapan', 'api terbuka'], zh: ['没有一种系统', '不能保证未来表现', '明火'] };
  for (const [lang, [universal, testLimit, flame]] of Object.entries(markers)) {
    const copy = prop(article, lang).initializer;
    assert.ok(prop(copy, 'answer').initializer.text.includes(universal), lang);
    assert.ok(prop(prop(copy, 'faqs').initializer.elements[2], 'answer').initializer.text.includes(testLimit), lang);
    const keypoints = prop(copy, 'keyPoints').initializer.elements.map(x => x.text).join(' ');
    assert.ok(keypoints.includes(flame), lang);
    const pricing = prop(prop(prop(copy, 'sections').initializer.elements[2], 'blocks').initializer.elements[1], 'pricingIds').initializer.elements.map(x => x.text);
    assert.deepEqual(pricing, ['waterproofing-bathroom-hack', 'waterproofing-flat-roof', 'waterproofing-balcony', 'waterproofing-wall-seepage', 'waterproofing-pu-injection']);
  }
});
