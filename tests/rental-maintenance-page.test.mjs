import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync('data/blog/content/rental-property-maintenance-checklist.ts','utf8');
const registry=readFileSync('data/blog/index.ts','utf8');
test('rental maintenance guide is registered in three languages with no authored price',()=>{
  assert.match(registry,/rentalPropertyMaintenanceChecklist/);
  assert.match(source,/slug: "rental-property-maintenance-checklist"/);
  for(const lang of ['en','ms','zh']) assert.match(source,new RegExp(`^  ${lang}: \\{`,'m'));
  assert.doesNotMatch(source,/\b(?:RM|MYR)\s*\d/i);
});
test('the guide retains electrical and access safety boundaries',()=>{
  assert.match(source,/do not open fittings/i);
  assert.match(source,/Jangan buka kelengkapan elektrik/i);
  assert.match(source,/不要打开电气设施/);
  assert.match(source,/notice requirements/);
  assert.match(source,/privacy requirements/);
});
