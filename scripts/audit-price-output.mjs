#!/usr/bin/env node
// Run against a locally started build: node scripts/audit-price-output.mjs
// This is an output regression check, not a semantic or site-wide price audit.
import assert from 'node:assert/strict';
const base = 'http://127.0.0.1:3000';
const response = await fetch(`${base}/ai/pricing.json`);
assert.equal(response.status, 200);
const feed = await response.json();
assert.equal(feed.services.length, 51);
assert.equal(feed.lastReviewed, undefined, 'historical review date must not be presented as the new price review');
for (const row of feed.services) {
  assert.equal(row.pricingType, 'starting_from', row.id);
  assert.equal(row.priceRange, undefined, row.id);
  assert.equal(row.lastReviewed, undefined, row.id);
  assert.equal(row.materials, undefined, row.id);
  assert.match(row.scope, /confirmed in the quotation/i, row.id);
}
const pu = feed.services.find((row) => row.id === 'waterproofing-pu-injection');
assert.equal(pu.startingPrice, 250);
assert.equal(pu.unit, 'per_injection');
for (const [lang, unit] of Object.entries({ en: 'per injection point', ms: 'per titik suntikan', zh: '每个注浆点' })) {
  const result = await fetch(`${base}/${lang}/services/waterproofing/pu-injection/`);
  assert.equal(result.status, 200, lang);
  const html = await result.text();
  const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const node = graphs.flatMap((g) => g['@graph'] ?? []).find((n) => n['@type'] === 'Service' && n.hasOfferCatalog);
  assert.ok(node, `${lang} service schema`);
  const spec = node.hasOfferCatalog.itemListElement[0].priceSpecification;
  assert.equal(spec.minPrice, 250, lang);
  assert.equal(spec.unitText, unit, lang);
  assert.equal(spec.maxPrice, undefined, lang);
  assert.equal(spec.price, undefined, `${lang} must not represent a starting price as fixed`);
  const bathroom = await fetch(`${base}/${lang}/services/waterproofing/bathroom-waterproofing/`);
  assert.equal(bathroom.status, 200, lang);
  const body = await bathroom.text();
  assert.ok(body.includes('RM2,200'), lang);
  assert.ok(!body.includes('The only reliable way to stop a bathroom leaking'), lang);
  const callout = await fetch(`${base}/${lang}/services/plumbing/callout-inspection/`);
  assert.equal(callout.status, 200, lang);
  const calloutHtml = await callout.text();
  const quoteText = { en: 'not a guarantee that items are included or excluded', ms: 'bukan jaminan ia termasuk atau dikecualikan', zh: '并不保证包含或排除' }[lang];
  assert.ok(calloutHtml.includes(quoteText), `${lang} scope disclaimer`);
  for (const claim of ['call-out fee is waived if you go ahead', 'yuran panggilan dikecualikan jika anda meneruskan', '上门费会免收']) assert.ok(!calloutHtml.includes(claim), `${lang} old call-out waiver`);
  const guide = await fetch(`${base}/${lang}/blog/bathroom-rebuild-cost-guide/`);
  assert.equal(guide.status, 200, lang);
  const guideHtml = await guide.text();
  for (const claim of ['full-rebuild row covers the whole sequence', 'merangkumi keseluruhan urutan di atas', '涵盖上述全部流程']) assert.ok(!guideHtml.includes(claim), `${lang} old package claim`);
}
console.log('PASS: 51 AI price rows checked; PU injection schema, bathroom, call-out and guide spot-checked in EN/MS/ZH. This does not validate all page copy, claims or production.');
