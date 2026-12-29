import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(path, 'utf8');

test('search does not invent a zero-width price range or a review date', () => {
  const source = read('data/search/build-index.ts');
  assert.match(source, /row\.priceRange \? \{ priceRange: row\.priceRange \} : \{\}/);
  assert.doesNotMatch(source, /lastReviewed: row\.lastReviewed/);
  assert.match(source, /getLocalizedPricingById\(pricingId, lang\)/);
});

test('public AI feed excludes historical review dates and unconfirmed materials', () => {
  const source = read('data/pricing/index.ts').split('export function getAiReadablePricing()')[1].split('// For sitemap / SEO')[0];
  assert.doesNotMatch(source, /lastReviewed\s*:/);
  assert.doesNotMatch(source, /materials\s*:/);
});

test('sub-service schema identifies the starting price and unit', () => {
  const schema = read('components/service/SubServiceJsonLd.tsx');
  assert.match(schema, /minPrice: pricing\.startingPrice/);
  assert.match(schema, /unitText: getPricingUnitsLabel\(pricing\.unit, lang\)/);
  assert.doesNotMatch(schema, /\bprice: pricing\.startingPrice/);
});

test('service headline cards use localized catalogue price and scope', () => {
  const source = read('components/service/StartingPricesSection.tsx');
  assert.match(source, /getServicePricingHeadline\(service\.slug, lang\)/);
  assert.match(source, /getHeadlinePricingEntry\(service\.slug, lang\)/);
  assert.match(source, /entry\.subService/);
});

test('scope lists are presented as discussion points rather than guaranteed inclusions', () => {
  const wording = read('data/pricing/scope-wording.ts');
  assert.match(wording, /not a guarantee that items are included or excluded/);
  assert.match(wording, /bukan jaminan ia termasuk atau dikecualikan/);
  assert.match(wording, /并不保证包含或排除/);
  for (const path of ['components/service/IncludesExcludesSection.tsx', 'components/service/SubServicePage.tsx']) {
    const source = read(path);
    assert.match(source, /getScopeDiscussionCopy\(lang\)/);
    assert.match(source, /description=\{scopeCopy\.note\}/);
  }
});

test('call-out waiver and bathroom package are quotation-specific in revised copy', () => {
  const plumbing = read('data/sub-services/content/plumbing.ts').split('slug: "callout-inspection"')[1].split('slug: "concealed-leak-repair"')[0];
  assert.doesNotMatch(plumbing, /fee is waived|waived if you proceed|yuran panggilan dikecualikan jika|上门费会免收/i);
  assert.match(plumbing, /any waiver are not assumed/);
  const article = read('data/blog/content/bathroom-rebuild-cost-guide.ts');
  assert.doesNotMatch(article, /full-rebuild row covers the whole sequence|merangkumi keseluruhan urutan di atas|涵盖上述全部流程/);
  assert.match(article, /not an approved package or fixed sequence/);
});

test('AI business knowledge and llms summary do not publish historical review dates as current price review', () => {
  const knowledge = read('lib/ai-knowledge.ts');
  const llms = read('app/llms.txt/route.ts');
  assert.doesNotMatch(knowledge, /PRICING_LAST_REVIEWED|pricingLastReviewed/);
  assert.doesNotMatch(llms, /knowledge\.pricing\.lastReviewed/);
});

test('area price cards do not present a historical catalogue review date as current price verification', () => {
  const source = read('components/area/AreaPricingSection.tsx');
  assert.doesNotMatch(source, /rate\.lastReviewed/);
  assert.match(source, /rate\.startingPrice/);
  assert.match(source, /rate\.disclaimer/);
});
