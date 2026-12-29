import test from 'node:test';
import assert from 'node:assert/strict';
import { checkPriceFeed } from '../lib/qa/price-feed-check.mjs';
const source = new Map([['test-id', { startingPrice: 120, unit: 'per_job' }]]);
function feed() {
  return {services:[{id:'test-id',startingPrice:120,unit:'per_job',currency:'MYR',pricingType:'starting_from',scope:'Scope confirmed in the quotation.'}]};
}
test('AI feed matches each local catalogue row and rejects price, unit, duplication and old ranges', () => {
  checkPriceFeed(feed(), source);
  for (const patch of [{startingPrice:121},{unit:'per_hour'},{currency:'USD'},{pricingType:'fixed'},{priceRange:{min:1}},{lastReviewed:'2024-01-01'},{materials:['unconfirmed']},{scope:'Included'}]) {
    const candidate = feed(); Object.assign(candidate.services[0],patch);
    assert.throws(() => checkPriceFeed(candidate,source));
  }
  const duplicate = feed(); duplicate.services.push({...duplicate.services[0]});
  assert.throws(() => checkPriceFeed(duplicate,source));
  const other = feed(); other.services[0].id = 'other';
  assert.throws(() => checkPriceFeed(other,source));
});
