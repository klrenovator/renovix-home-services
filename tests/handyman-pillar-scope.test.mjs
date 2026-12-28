import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

test('handyman pillar no longer promises fixed photo quotes or unconfirmed inclusions', () => {
  const history = JSON.parse(readFileSync('data/seo-planning/price-history/internal-review-handyman-pillar-02.json', 'utf8'));
  for (const [lang, marker] of Object.entries({ en: 'written quotation', ms: 'sebut harga bertulis', zh: '书面报价' })) {
    const file = lang === 'en' ? 'data/service-content/handyman.ts' : `data/service-content/translations/${lang}/handyman.ts`;
    const tree = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
    const root = tree.statements.find(ts.isVariableStatement).declarationList.declarations[0].initializer;
    const prop = (object, key) => object.properties.find(item => item.name?.getText(tree) === key);
    const answer = prop(prop(root, 'answerFirst').initializer.elements[1], 'answer').initializer.text;
    assert.ok(answer.includes(marker), lang);
    assert.ok(history.fields[lang].includes && history.fields[lang]['answerFirst.1.answer']);
    const includes = prop(root, 'includes').initializer.getText(tree);
    assert.doesNotMatch(includes, /fixed quote from photos|凭 WhatsApp 照片固定报价/i, lang);
  }
});
