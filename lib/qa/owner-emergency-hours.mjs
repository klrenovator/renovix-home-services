import ts from 'typescript';

/** Exempt only the exact owner-confirmed hours literal inside the scoped data
 * object. If the service set changes, fail closed and scan the whole file. */
export function approvedEmergencyHoursSource(file, source) {
  if (file !== 'data/emergency-service.ts') return { source, approved: false };
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  let declaration;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(tree) === 'emergencyService') declaration = node;
    ts.forEachChild(node, visit);
  }
  visit(tree);
  if (!declaration || !ts.isAsExpression(declaration.initializer) || !ts.isObjectLiteralExpression(declaration.initializer.expression)) return { source, approved: false };
  const object = declaration.initializer.expression;
  const get = name => object.properties.filter(item => item.name?.getText(tree) === name);
  const services = get('services'), availability = get('availability');
  if (services.length !== 1 || availability.length !== 1 || !ts.isPropertyAssignment(services[0]) || !ts.isPropertyAssignment(availability[0])) return { source, approved: false };
  let list = services[0].initializer;
  if (ts.isAsExpression(list)) list = list.expression;
  const hours = availability[0].initializer;
  if (!ts.isArrayLiteralExpression(list) || list.elements.length !== 2 || list.elements.some(x => !ts.isStringLiteral(x)) || list.elements.map(x=>x.text).join(',') !== 'plumbing,electrical' || !ts.isStringLiteral(hours) || hours.text !== '24/7') return { source, approved: false };
  return { source: source.slice(0,hours.getStart(tree)) + '"owner-confirmed-scoped-hours"' + source.slice(hours.end), approved: true };
}
