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

test('current source-inspected mappings remain existing references, never capability approval', async () => {
  const { readFile } = await import('node:fs/promises');
  const data = JSON.parse(await readFile('data/seo-planning/service-taxonomy.json','utf8'));
  const inventory = JSON.parse(await readFile('data/seo-planning/existing-pages.json','utf8'));
  assert.deepEqual(validateTaxonomy(data, inventory), []);
  const mapped = data.categories.flatMap(c => c.items).filter(i => i.mappingBasis?.startsWith('Local source '));
  assert.equal(mapped.length, 72);
  for (const item of mapped) {
    assert.equal(item.capabilityStatus, 'unverified', item.id);
    assert.match(item.mappingBasis, /comparison only/);
    const sourcePath = item.mappingBasis.match(/^Local source ([^:]+):/)?.[1];
    assert.ok(sourcePath?.startsWith('data/sub-services/content/'));
    const source = await readFile(sourcePath,'utf8');
    const slug = item.existingPage.split('/').filter(Boolean).at(-1);
    assert.ok(source.includes(`slug: "${slug}"`), item.id);
  }
});

test('comparison pages require existing route, unique entries and rationale', () => {
  const data = sample(), item = data.categories[0].items[0];
  item.comparisonPages = [{path:'/en/services/tiling/',basis:'Existing pillar discusses tiling; scope unverified.'}];
  assert.deepEqual(validateTaxonomy(data,snapshot),[]);
  item.comparisonPages.push({path:'/en/services/tiling/',basis:'duplicate'});
  assert.match(validateTaxonomy(data,snapshot).join(),/invalid or duplicate comparison/);
  item.comparisonPages = [{path:'/en/missing/',basis:''}];
  assert.match(validateTaxonomy(data,snapshot).join(),/invalid or duplicate comparison/);
});


test('pillar, article and problem comparison references cite present source text and remain unverified', async () => {
  const { readFile } = await import('node:fs/promises');
  const data = JSON.parse(await readFile('data/seo-planning/service-taxonomy.json','utf8'));
  const items = data.categories.flatMap(c => c.items).filter(i => i.comparisonPages?.length);
  assert.equal(items.length,124);
  for (const item of items) {
    assert.equal(item.capabilityStatus,'unverified',item.id);
    for (const ref of item.comparisonPages) {
      const match = ref.basis.match(/^Local source (data\/(?:service-content|problem-content|blog\/content|sub-services\/content)\/[a-z-]+\.ts) (?:mentions|contains) “([^”]+)”/);
      assert.ok(match,item.id);
      const source = await readFile(match[1],'utf8');
      assert.ok(source.toLowerCase().includes(match[2].toLowerCase()),item.id);
    }
  }
});
