import test from 'node:test';
import assert from 'node:assert/strict';
import { validateTaxonomy, taxonomySummary } from '../lib/seo-planning/taxonomy.mjs';
const snapshot = { records: [{ category: 'service', paths: { en: '/en/services/tiling/' } }] };
function sample() { return { source: 'brief', categories: [{ id: 'tiling', name: 'Tiling', existingPillar: '/en/services/tiling/', items: [{ id: 'tiling:tiles', name: 'Tiles', capabilityStatus: 'unverified', explicitlyConditional: false }] }] }; }
test('unverified terms are not counted as approved services', () => {
  const data = sample(); assert.deepEqual(validateTaxonomy(data, snapshot), []);
  assert.equal(taxonomySummary(data)[0].approved, 0); assert.equal(taxonomySummary(data)[0].unverified, 1);
});
test('approval requires business evidence and genuine date', () => {
  const data = sample(), item = data.categories[0].items[0]; item.capabilityStatus = 'approved';
  assert.match(validateTaxonomy(data, snapshot).join(), /business decision requires/);
  item.evidence = {source:'owner email', reviewer:'editor', reviewedOn:'2026-02-30'};
  assert.match(validateTaxonomy(data, snapshot).join(), /business decision requires/);
  item.evidence.reviewedOn = '2026-12-09'; assert.deepEqual(validateTaxonomy(data, snapshot), []);
});
test('detect duplicate items and missing pillar', () => {
  const data = sample(); data.categories[0].items.push({...data.categories[0].items[0]}); data.categories[0].existingPillar = '/en/services/missing/';
  const errors = validateTaxonomy(data, snapshot).join(); assert.match(errors, /duplicate/); assert.match(errors, /pillar/);
});
