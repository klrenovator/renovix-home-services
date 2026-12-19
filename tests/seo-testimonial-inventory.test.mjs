import test from 'node:test';
import assert from 'node:assert/strict';
import { inspectReviewDictionary } from '../lib/seo-planning/testimonial-inventory.mjs';
const example = `export const en = { home: { reviews: { description: 'Description', postedOn: 'Posted', items: [{name:'Name',area:'Area',service:'Service',quote:'Quote'}] } } };`;
test('counts structured items without claiming they are authentic', () => { const result = inspectReviewDictionary(example, 'en'); assert.equal(result.entries, 1); assert.equal(result.complete, 1); assert.equal(result.attribution, 'Posted'); assert.equal('verified' in result, false); });
test('reports incomplete fields rather than inventing data', () => { const result = inspectReviewDictionary(example.replace("quote:'Quote'", "quote:''"), 'en'); assert.equal(result.complete, 0); });
test('rejects missing structure, syntax errors and unsupported languages', () => { assert.throws(() => inspectReviewDictionary('export const en = {}', 'en'), /not found/); assert.throws(() => inspectReviewDictionary('const en = {', 'en'), /invalid TypeScript/); assert.throws(() => inspectReviewDictionary(example, 'fr'), /Unsupported/); });
