import ts from 'typescript';

// Offline review leads only: different figures or units may describe different
// scopes, and identical figures do not establish an accurate or current price.
function parse(source, name) {
  const tree = ts.createSourceFile(name, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  if (tree.parseDiagnostics.length) throw new Error(`Cannot parse ${name}: ${ts.flattenDiagnosticMessageText(tree.parseDiagnostics[0].messageText, ' ')}`);
  return tree;
}
function property(object, name) {
  return object.properties.find(p => ts.isPropertyAssignment(p) && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && p.name.text === name)?.initializer;
}
function text(node) {
  return node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) ? node.text : undefined;
}
function visit(tree, callback) {
  function walk(node) {
    if (ts.isObjectLiteralExpression(node)) callback(node);
    ts.forEachChild(node, walk);
  }
  walk(tree);
}
export function cataloguePrices(source, name = 'pricing.ts') {
  const prices = new Map();
  visit(parse(source, name), object => {
    const id = text(property(object, 'id'));
    const priceNode = property(object, 'startingPrice');
    if (!id || !priceNode) return;
    if (!ts.isNumericLiteral(priceNode)) throw new Error(`Non-literal starting price for ${id}`);
    if (prices.has(id)) throw new Error(`Duplicate pricing id: ${id}`);
    prices.set(id, { startingPrice: Number(priceNode.text), unit: text(property(object, 'unit')) ?? null });
  });
  if (!prices.size) throw new Error('No literal pricing rows found');
  return prices;
}
export function metadataPriceLeads(source, name, catalogue) {
  const leads = [];
  visit(parse(source, name), object => {
    const slug = text(property(object, 'slug'));
    const id = text(property(object, 'pricingId'));
    if (!slug || !id) return;
    const row = catalogue.get(id);
    if (!row) throw new Error(`Unknown pricing id ${id} for ${slug}`);
    for (const language of ['en', 'ms', 'zh']) {
      const local = property(object, language);
      if (!local || !ts.isObjectLiteralExpression(local)) continue;
      const metadata = text(property(local, 'metaDescription'));
      if (metadata === undefined) continue;
      const amounts = [...metadata.matchAll(/\bRM\s*([\d,]+(?:\.\d+)?)/gi)].map(m => Number(m[1].replaceAll(',', '')));
      if (!amounts.length) continue;
      const line = local.getSourceFile().getLineAndCharacterOfPosition(property(local, 'metaDescription').getStart()).line + 1;
      leads.push({ file: name, line, slug, pricingId: id, language, metadataAmounts: amounts, cataloguePrice: row.startingPrice, catalogueUnit: row.unit, differs: !amounts.includes(row.startingPrice) });
    }
  });
  return leads;
}
