import test from 'node:test';
import assert from 'node:assert/strict';
import { validateRouteCollisions } from '../lib/seo-planning/route-collisions.mjs';
const snapshot = { records: [{ paths: { en: '/en/existing/', ms: '/ms/sedia/', zh: '/zh/existing/' } }, { paths: { en: '/en/other/', ms: '/ms/other/', zh: '/zh/other/' } }] };
const locales = (en = '/en/new/', ms = '/ms/new/', zh = '/zh/new/') => ({ en: { path: en }, ms: { path: ms }, zh: { path: zh } });
const record = (id, status = 'planned') => ({ id, status, locales: locales() });
test('duplicate planned paths are rejected; excluded records do not claim routes', () => {
  const a = record('a'), b = record('b');
  assert.match(validateRouteCollisions([a, b], snapshot).join('\n'), /already claimed by a/);
  b.status = 'excluded'; assert.deepEqual(validateRouteCollisions([a, b], snapshot), []);
});
test('approved new routes require explicit purpose and cannot collide with existing routes', () => {
  const a = record('a', 'approved'); assert.match(validateRouteCollisions([a], snapshot).join(), /require routePlan/);
  a.routePlan = { purpose: 'new' }; assert.deepEqual(validateRouteCollisions([a], snapshot), []);
  a.locales.en.path = '/en/existing/'; assert.match(validateRouteCollisions([a], snapshot).join(), /already in local sitemap/);
});
test('existing routes must match one locale group and carry dated evidence', () => {
  const a = record('a', 'approved'); a.locales = locales('/en/existing/', '/ms/sedia/', '/zh/existing/'); a.routePlan = { purpose: 'existing', evidence: 'Source', reviewer: 'Editor', reviewedOn: '2026-12-09' };
  assert.deepEqual(validateRouteCollisions([a], snapshot), []);
  a.locales.ms.path = '/ms/other/'; a.routePlan.reviewedOn = '2026-02-30';
  const errors = validateRouteCollisions([a], snapshot).join(); assert.match(errors, /one complete/); assert.match(errors, /evidence, reviewer and date/);
});
test('published new routes collide after local inventory refresh until reconciled as existing', () => {
  const a = record('a', 'published'); a.routePlan = { purpose: 'new' }; a.locales = locales('/en/existing/', '/ms/sedia/', '/zh/existing/');
  assert.match(validateRouteCollisions([a], snapshot).join(), /already in local sitemap/);
  a.routePlan = { purpose: 'existing', evidence: 'Verified record', reviewer: 'Editor', reviewedOn: '2026-12-09' };
  assert.deepEqual(validateRouteCollisions([a], snapshot), []);
});
test('invalid proposed paths and absent inventory fail closed', () => {
  const a = record('a'); a.locales.en.path = '/en/../bad/'; assert.match(validateRouteCollisions([a], snapshot).join(), /invalid en route/);
  assert.match(validateRouteCollisions([a], {}).join(), /inventory required/);
});
