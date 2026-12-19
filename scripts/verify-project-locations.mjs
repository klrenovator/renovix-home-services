#!/usr/bin/env node
/** Offline structural check, not independent verification of job records. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const read = path => readFileSync(join(root, path), 'utf8');
const guides = new Set();
for (const chunk of read('data/locations/registry.ts').split(/\n\s*\{\n/).slice(1)) {
  const id = chunk.match(/id:\s*"((?:kuala-lumpur|selangor)\/[a-z0-9-]+)"/)?.[1];
  if (id && chunk.includes('published: true')) guides.add(id);
}
const projectSource = process.argv[2] ? readFileSync(process.argv[2], 'utf8') : read('data/project-content/projects.ts');
const file = ts.createSourceFile('projects.ts', projectSource, ts.ScriptTarget.Latest, true);
const declarations = file.statements.filter(ts.isVariableStatement).flatMap(s => [...s.declarationList.declarations]);
const array = declarations.find(d => d.name.getText(file) === 'projects')?.initializer;
if (!array || !ts.isArrayLiteralExpression(array) || !guides.size) throw Error('Could not parse project or area registries');
const prop = (obj, name) => obj && ts.isObjectLiteralExpression(obj) ? obj.properties.find(p => ts.isPropertyAssignment(p) && p.name.getText(file).replace(/["']/g, '') === name)?.initializer : undefined;
const str = node => node && ts.isStringLiteral(node) ? node.text : undefined;
const failures = [], tagged = [], pending = [];
for (const item of array.elements) {
  if (!ts.isObjectLiteralExpression(item)) { failures.push('Project entry is not a literal object'); continue; }
  const slug = str(prop(item, 'slug'));
  const status = str(prop(item, 'status'));
  if (!slug || !status) { failures.push('Project missing literal slug or status'); continue; }
  const location = prop(item, 'location');
  if (!location) { if (status === 'published') pending.push(slug); continue; }
  const region = str(prop(location, 'region')), areaNode = prop(location, 'area'), area = str(areaNode);
  const verification = prop(location, 'verification');
  const source = str(prop(verification, 'source')), reviewer = str(prop(verification, 'reviewer')), date = str(prop(verification, 'reviewedOn'));
  const validDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) && new Date(Date.parse(date)).toISOString().slice(0, 10) === date;
  if (!['kuala-lumpur', 'selangor'].includes(region) || (areaNode && (!area || !guides.has(`${region}/${area}`))) || !source?.trim() || !reviewer?.trim() || !validDate) {
    failures.push(`${slug}: invalid location or missing job-specific verification reference, reviewer or date`);
  } else if (status === 'published') tagged.push(slug);
}
console.log('Project location check (repository only; evidence references are not independently verified)');
console.log(`Published with verification reference: ${tagged.length}; pending location evidence: ${pending.length}`);
for (const slug of pending) console.log(`  pending: ${slug}`);
if (failures.length) { for (const failure of failures) console.error(`  ERROR: ${failure}`); process.exitCode = 1; }
else console.log('PASS — configured locations have valid guide references and verification fields; records still require human checking.');
