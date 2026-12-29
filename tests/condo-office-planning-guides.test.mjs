import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const registry=readFileSync('data/blog/index.ts','utf8');
for(const [slug,entry] of [['condo-bathroom-renovation-planning','condoBathroomRenovationPlanning'],['occupied-office-maintenance-planning','occupiedOfficeMaintenancePlanning']]) {
 const s=readFileSync(`data/blog/content/${slug}.ts`,'utf8');
 test(`${slug} is registered with localized copy and no fixed prices`,()=>{
  assert.ok(registry.includes(entry));
  for(const lang of ['en','ms','zh']) assert.match(s,new RegExp(`^  ${lang}: \\{`,'m'));
  assert.doesNotMatch(s,/\b(?:RM|MYR)\s*\d/i);
 });
}
test('condo bathroom guide retains electrical and waterproofing cautions',()=>{
 const s=readFileSync('data/blog/content/condo-bathroom-renovation-planning.ts','utf8');
 for(const p of ['appropriately qualified personnel','pihak yang berkelayakan','具备适当资格的人员','complete waterproofing system','keseluruhan sistem kalis air','完整防水系统']) assert.ok(s.toLowerCase().includes(p.toLowerCase()),p);
});
test('office maintenance guide retains electrical and fire safety cautions',()=>{
 const s=readFileSync('data/blog/content/occupied-office-maintenance-planning.ts','utf8');
 for(const p of ['Do not open fittings','Jangan buka kelengkapan','不要打开设施','fire-safety systems','sistem keselamatan kebakaran','消防系统']) assert.ok(s.includes(p),p);
});
