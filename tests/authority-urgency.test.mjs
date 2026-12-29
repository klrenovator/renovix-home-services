import test from 'node:test';
import assert from 'node:assert/strict';
import { hasUrgencyTerm } from '../lib/qa/authority-urgency.mjs';
test('urgency triage catches standalone public terms without matching code identifiers or imports', () => {
  for (const line of ['"Emergency repairs are available"', '"contact emergency services"', '"khidmat kecemasan"', '"紧急维修"', '"应急维修"']) assert.equal(hasUrgencyTerm(line),true,line);
  for (const line of ['const emergencyService = x;', '<EmergencyServiceSection service={x} />;', 'import { x } from "@/data/emergency-service";', '/** Emergency note', ' // emergency warning']) assert.equal(hasUrgencyTerm(line),false,line);
});
