import ts from 'typescript';

// Static inventory only; never interprets a named review as authentic or approved.
const property = (node, key) => node && ts.isObjectLiteralExpression(node) ? node.properties.find(p => ts.isPropertyAssignment(p) && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && p.name.text === key)?.initializer : undefined;
export function inspectReviewDictionary(source, language) {
  if (!['en', 'ms', 'zh'].includes(language)) throw new Error('Unsupported language');
  const file = ts.createSourceFile(`${language}.ts`, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  if (file.parseDiagnostics.length) throw new Error(`${language}: invalid TypeScript source`);
  let dictionary;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === language) dictionary = node.initializer;
    ts.forEachChild(node, visit);
  }
  visit(file);
  const reviews = property(property(dictionary, 'home'), 'reviews');
  const items = property(reviews, 'items');
  if (!reviews || !items || !ts.isArrayLiteralExpression(items)) throw new Error(`${language}: review items not found`);
  const required = ['name', 'area', 'service', 'quote'];
  let complete = 0;
  for (const item of items.elements) if (required.every(key => { const value = property(item, key); return value && ts.isStringLiteral(value) && value.text.trim(); })) complete++;
  const attribution = property(reviews, 'postedOn');
  const description = property(reviews, 'description');
  if (!attribution || !ts.isStringLiteral(attribution) || !description || !ts.isStringLiteral(description)) throw new Error(`${language}: review attribution or description not found`);
  return { language, entries: items.elements.length, complete, attribution: attribution.text, description: description.text };
}
