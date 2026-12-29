import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { approvedEmergencyHoursSource } from '../lib/qa/owner-emergency-hours.mjs';
import { findForbiddenHoursClaims } from '../lib/qa/business-hours-claims.mjs';
const file='data/emergency-service.ts', source=readFileSync(file,'utf8');
test('hours exemption applies only to the exact owner-confirmed scoped field', () => {
  const result=approvedEmergencyHoursSource(file,source);
  assert.equal(result.approved,true);
  assert.ok(!findForbiddenHoursClaims(result.source).includes('24/7'));
  assert.equal(approvedEmergencyHoursSource('data/other.ts',source).approved,false);
  for (const changed of [source.replace('"plumbing", "electrical"','"plumbing", "electrical", "painting"'),source.replace('"plumbing", "electrical"','"plumbing"'),source.replace('availability: "24/7"','availability: "24 hours"')]) {
    const r=approvedEmergencyHoursSource(file,changed);
    assert.equal(r.approved,false);
    assert.ok(findForbiddenHoursClaims(r.source).length>0);
  }
  const extra=approvedEmergencyHoursSource(file,source+'\nconst broad = "24/7 emergency services";\n');
  assert.equal(extra.approved,true);
  assert.ok(findForbiddenHoursClaims(extra.source).includes('24/7'));
  assert.ok(findForbiddenHoursClaims(extra.source).includes('emergency service'));
});
