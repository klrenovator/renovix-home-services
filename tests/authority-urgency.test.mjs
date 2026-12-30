import test from 'node:test';
import assert from 'node:assert/strict';
import { hasUrgencyTerm } from '../lib/qa/authority-urgency.mjs';
test('urgency triage catches standalone public terms without matching code identifiers or imports', () => {
  for (const line of ['"Emergency repairs are available"', '"contact emergency services"', '"khidmat kecemasan"', '"紧急维修"', '"应急维修"']) assert.equal(hasUrgencyTerm(line),true,line);
  for (const line of ['const emergencyService = x;', '<EmergencyServiceSection service={x} />;', 'import { x } from "@/data/emergency-service";', '/** Emergency note', ' // emergency warning']) assert.equal(hasUrgencyTerm(line),false,line);
});
test('negated terms and internal ids do not mask actual urgency on the same line', () => {
  for (const text of ['非紧急额外工作', '<section aria-labelledby="emergency-service-title">', '<h2 id="emergency-service-title">{copy.title}</h2>']) assert.equal(hasUrgencyTerm(text), false, text);
  for (const text of ['非紧急工作；紧急维修全天候', '<div id="emergency-service-title">Emergency repairs</div>', '<img alt="emergency service">']) assert.equal(hasUrgencyTerm(text), true, text);
});
