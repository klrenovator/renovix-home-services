import assert from 'node:assert/strict';

/** Compare feed output to current source rows, not to market prices or owner approval. */
export function checkPriceFeed(feed, catalogue) {
  assert.ok(Array.isArray(feed.services), 'AI feed must contain services');
  assert.equal(feed.services.length, catalogue.size, 'AI feed row count');
  const seen = new Set();
  for (const row of feed.services) {
    assert.ok(!seen.has(row.id), `duplicate AI price id: ${row.id}`);
    seen.add(row.id);
    const source = catalogue.get(row.id);
    assert.ok(source, `unknown AI price id: ${row.id}`);
    assert.equal(row.startingPrice, source.startingPrice, `${row.id} starting price`);
    assert.equal(row.unit, source.unit, `${row.id} unit`);
    assert.equal(row.currency, 'MYR', `${row.id} currency`);
    assert.equal(row.pricingType, 'starting_from', `${row.id} pricing type`);
    assert.equal(row.priceRange, undefined, `${row.id} historical range`);
    assert.equal(row.lastReviewed, undefined, `${row.id} historical review date`);
    assert.equal(row.materials, undefined, `${row.id} historical materials`);
    assert.match(row.scope, /confirmed in the quotation/i, `${row.id} quotation scope`);
  }
  for (const id of catalogue.keys()) assert.ok(seen.has(id), `missing AI price id: ${id}`);
  assert.equal(feed.lastReviewed, undefined, 'historical review date');
}
