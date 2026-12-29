import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
const source = readFileSync('data/emergency-service.ts','utf8');
const compiled = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
const sandbox = {exports:{}}; runInNewContext(compiled,sandbox);
const { emergencyService, getEmergencyServiceCopy } = sandbox.exports;
test('owner emergency terms are limited to plumbing and electrical, separately from ordinary catalogue prices', () => {
  assert.deepEqual(Array.from(emergencyService.services), ['plumbing','electrical']);
  assert.equal(emergencyService.availability,'24/7');
  assert.equal(emergencyService.inspectionFee,150);
  assert.equal(emergencyService.travelIncluded,true);
  assert.match(emergencyService.electricalPersonnel,/appropriately qualified electrician/);
  assert.match(emergencyService.coverage,/case by case/);
  assert.match(emergencyService.responseTime,/no fixed response time/);
  assert.match(emergencyService.feeTreatment,/otherwise RM150 is payable/);
  const pricing = readFileSync('data/pricing/pricing.ts','utf8');
  assert.match(pricing,/id: "plumbing-callout"[\s\S]*?startingPrice: 120/);
});
test('all emergency language versions include the fee, travel, case-by-case timing and immediate-danger guidance', () => {
  for (const [lang, travel, circumstance, danger] of [['en','includes travel','depends on location','immediate danger'],['ms','termasuk perjalanan','bergantung pada lokasi','bahaya segera'],['zh','包含交通费','取决于地点','即时危险']]) {
    const copy=getEmergencyServiceCopy(lang);
    assert.ok(copy.availability.includes('24/7'),lang);
    assert.ok(copy.availability.includes(circumstance),lang);
    assert.ok(copy.fees.includes('RM150'),lang);
    assert.ok(copy.fees.includes(travel),lang);
    assert.ok(copy.safety.includes(danger),lang);
    assert.ok(copy.electrical,lang);
  }
  const section=readFileSync('components/service/EmergencyServiceSection.tsx','utf8');
  assert.match(section,/emergencyService\.services\.some/);
  for(const file of ['components/service/ServicePage.tsx','components/service/SubServicePage.tsx']) assert.match(readFileSync(file,'utf8'),/EmergencyServiceSection/);
  for(const file of ['data/pricing/index.ts','lib/ai-knowledge.ts','app/llms.txt/route.ts']) assert.match(readFileSync(file,'utf8'),/emergencyService|getEmergencyServiceCopy/);
});
