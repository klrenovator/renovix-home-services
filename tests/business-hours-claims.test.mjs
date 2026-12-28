import test from 'node:test';
import assert from 'node:assert/strict';
import { findForbiddenHoursClaims } from '../lib/qa/business-hours-claims.mjs';
test('allows specific safety instruction without masking other claims in the same file', () => {
  assert.deepEqual(findForbiddenHoursClaims('In immediate danger, contact emergency services.'), []);
  assert.deepEqual(findForbiddenHoursClaims('Contact emergency services if there is immediate danger.'), []);
  assert.deepEqual(findForbiddenHoursClaims('If there is immediate danger, contact the appropriate emergency services.'), []);
  assert.deepEqual(findForbiddenHoursClaims('Contact the appropriate emergency services. We provide emergency services.'), ['emergency service']);
  assert.deepEqual(findForbiddenHoursClaims('Contact the appropriate emergency services provided by Renovix.'), ['emergency service']);
  assert.deepEqual(findForbiddenHoursClaims('Contact emergency services. We offer emergency service.'), ['emergency service']);
  assert.deepEqual(findForbiddenHoursClaims('Contact emergency services provided by Renovix.'), ['emergency service']);
  assert.ok(findForbiddenHoursClaims('We offer 24/7 emergency services.').includes('24/7'));
  assert.ok(findForbiddenHoursClaims('We offer 24/7 emergency services.').includes('emergency service'));
});
test('scan is case-insensitive and flags unknown paraphrases conservatively', () => {
  assert.ok(findForbiddenHoursClaims('Open 24 HOURS').includes('24 hours'));
  assert.ok(findForbiddenHoursClaims('Call emergency services').includes('emergency service'));
});
