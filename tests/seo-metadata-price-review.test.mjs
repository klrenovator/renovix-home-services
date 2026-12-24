import test from 'node:test';
import assert from 'node:assert/strict';
import { cataloguePrices, metadataPriceLeads } from '../lib/seo-planning/metadata-price-review.mjs';
const catalogue = cataloguePrices(`const rows = [{ id: 'one', startingPrice: 1500, unit: 'per_job' }, { id: 'two', startingPrice: 1.2, unit: 'per_sqft' }];`);
test('extracts literal metadata per locale and matches comma and decimal prices', () => {
  const source = `const rows = [{ slug:'a', pricingId:'one', en:{metaDescription:'From RM 1,500 / job'}, ms:{metaDescription:'RM16 sekaki'}, zh:{metaDescription:'无价格'} }, { slug:'b', pricingId:'two', en:{metaDescription:'RM1.20'}, ms:{metaDescription:'no amount'}, zh:{metaDescription:'RM 2'} }];`;
  const found = metadataPriceLeads(source, 'fixture.ts', catalogue);
  assert.deepEqual(found.map(x => [x.slug, x.language, x.metadataAmounts, x.differs]), [['a','en',[1500],false],['a','ms',[16],true],['b','en',[1.2],false],['b','zh',[2],true]]);
  assert.equal(found[0].catalogueUnit, 'per_job');
  assert.equal(found[0].line, 1);
});
test('flags missing catalogue ids and malformed TypeScript instead of silently passing', () => {
  assert.throws(() => metadataPriceLeads(`const x = [{slug:'a',pricingId:'unknown'}]`, 'x.ts', catalogue), /Unknown pricing id/);
  assert.throws(() => metadataPriceLeads(`const x = [{`, 'x.ts', catalogue), /Cannot parse/);
  assert.throws(() => cataloguePrices(`const x = [{id:'a',startingPrice: 5},{id:'a',startingPrice: 5}]`), /Duplicate/);
  assert.throws(() => cataloguePrices(`const x = [{id:'a',startingPrice: VALUE}]`), /Non-literal/);
});
test('several figures match if any equals the catalogue, without inferring scope or validity', () => {
  const leads = metadataPriceLeads(`const x=[{slug:'a',pricingId:'one',en:{metaDescription:'RM20–RM 1,500'}}]`, 'x.ts', catalogue);
  assert.deepEqual(leads[0].metadataAmounts, [20, 1500]);
  assert.equal(leads[0].differs, false);
});
