import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const registry=readFileSync('data/blog/index.ts','utf8');
for(const [slug,entry] of [['house-renovation-cost-planning','houseRenovationCostPlanning'],['balcony-leak-assessment-before-refinishing','balconyLeakAssessmentBeforeRefinishing']]) {
  const s=readFileSync(`data/blog/content/${slug}.ts`,'utf8');
  test(`${slug} has localized copy and no authored prices`,()=>{
    assert.ok(registry.includes(entry));
    for(const lang of ['en','ms','zh']) assert.match(s,new RegExp(`^  ${lang}: \\{`,'m'));
    assert.doesNotMatch(s,/\b(?:RM|MYR)\s*\d/i);
  });
}
test('balcony guide retains edge and waterproofing cautions',()=>{
  const s=readFileSync('data/blog/content/balcony-leak-assessment-before-refinishing.ts','utf8');
  for(const phrase of ['exposed edges','tepian terdedah','暴露边缘','not a substitute for an appropriate waterproofing system','tidak menggantikan sistem kalis air yang sesuai','不能取代适当的防水系统']) assert.ok(s.includes(phrase),phrase);
});
test('renovation guide retains qualified work and structural approval cautions',()=>{
  const s=readFileSync('data/blog/content/house-renovation-cost-planning.ts','utf8');
  for(const phrase of ['appropriately qualified personnel','pihak yang berkelayakan','具备适当资格的人员','structural changes','perubahan struktur','结构改动']) assert.ok(s.toLowerCase().includes(phrase.toLowerCase()),phrase);
});
