import test from 'node:test';
import assert from 'node:assert/strict';
import { validateClaimReview } from '../lib/seo-planning/claim-review.mjs';
const inventory = { records: [{ paths: { en: '/en/services/example/' } }] };
const sources = new Map([['data/service-content/example.ts', 'An example existing claim.']]);
function sample() { return { source: 'Local source', claims: [{ id: 'example', category: 'safety', sourceFile: 'data/service-content/example.ts', route: '/en/services/example/', excerpt: 'example existing claim', reviewQuestion: 'Check it', language: 'en', status: 'pending' }] }; }
test('accepts a pending exact source excerpt and local route', () => assert.deepEqual(validateClaimReview(sample(), inventory, sources), []));
test('changed excerpt, unsafe path, unknown route and unsupported status fail', () => { const d = sample(); d.claims[0].excerpt = 'changed'; d.claims[0].route = '/en/missing/'; d.claims[0].status = 'approved'; let e = validateClaimReview(d, inventory, sources).join(); assert.match(e, /excerpt not found/); assert.match(e, /route absent/); assert.match(e, /only pending/); d.claims[0].sourceFile = 'data/service-content/../secret.ts'; e = validateClaimReview(d, inventory, sources).join(); assert.match(e, /invalid allowed source/); });
test('duplicate IDs and missing context fail', () => { const d = sample(); d.claims.push({ ...d.claims[0], reviewQuestion: '' }); const e = validateClaimReview(d, inventory, sources).join(); assert.match(e, /duplicate claim ID/); assert.match(e, /review question/); });
