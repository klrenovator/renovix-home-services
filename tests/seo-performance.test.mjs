import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzePerformance } from '../lib/seo-planning/performance.mjs';
const inventory = { records: [{ paths: { en: '/en/', ms: '/ms/', zh: '/zh/' } }] };
const input = () => ({ source: 'Test fixture', observedOn: '2026-12-09', periodStart: '2026-11-01', periodEnd: '2026-11-30', completeExport: false, pages: [{ url: 'https://renovixhomeservices.my/en/', clicks: 2, impressions: 10 }, { url: 'https://renovixhomeservices.my/ms/', clicks: 0, impressions: 0 }] });
test('calculates per-page CTR and leaves zero-impression CTR unknown', () => {
  const report = analyzePerformance(input(), inventory);
  assert.deepEqual(report.errors, []);
  assert.equal(report.pages[0].ctr, 0.2);
  assert.equal(report.pages[1].ctr, null);
  assert.equal(report.completeExport, false);
});
test('rejects duplicates, unknown URLs, and noncanonical URLs', () => {
  const data = input();
  data.pages.push({ ...data.pages[0] }, { url: 'https://other.example/en/', clicks: 0, impressions: 1 }, { url: 'https://renovixhomeservices.my/en/?q=x', clicks: 0, impressions: 1 }, { url: 'https://renovixhomeservices.my/en/missing/', clicks: 0, impressions: 1 });
  const { errors } = analyzePerformance(data, inventory);
  assert.ok(errors.some(e => e.includes('duplicate')));
  assert.ok(errors.some(e => e.includes('canonical-form')));
  assert.ok(errors.some(e => e.includes('not in the local')));
});
test('rejects malformed dates, missing completeness and impossible counts', () => {
  const data = input(); data.observedOn = '2026-02-30'; data.periodStart = '2026-12-01'; delete data.completeExport; data.pages[0].clicks = 11;
  const { errors } = analyzePerformance(data, inventory);
  assert.ok(errors.some(e => e.includes('observedOn')));
  assert.ok(errors.some(e => e.includes('period')));
  assert.ok(errors.some(e => e.includes('completeExport')));
  assert.ok(errors.some(e => e.includes('clicks')));
});
test('rejects observation before period end and malformed rows', () => {
  const data = input(); data.observedOn = '2026-11-20'; data.pages.push(null);
  const { errors } = analyzePerformance(data, inventory);
  assert.ok(errors.some(e => e.includes('precede')));
  assert.ok(errors.some(e => e.includes('must be an object')));
});
