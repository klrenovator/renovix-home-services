import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cataloguePrices} from '../lib/seo-planning/metadata-price-review.mjs';
import {checkOwnerPrices} from '../lib/seo-planning/owner-price-check.mjs';
const rows=JSON.parse(readFileSync('data/seo-planning/owner-price-snapshot.json','utf8')).rows;
const catalogue=cataloguePrices(readFileSync('data/pricing/pricing.ts','utf8'));
test('all owner snapshot IDs and amounts match current catalogue',()=>assert.deepEqual(checkOwnerPrices(rows,catalogue),[]));
test('price snapshot rejects altered, duplicate and missing rows',()=>{
 assert.ok(checkOwnerPrices([{...rows[0],startingPrice:0},...rows.slice(1)],catalogue).some(e=>e.startsWith('starting price mismatch')));
 assert.ok(checkOwnerPrices([...rows,rows[0]],catalogue).some(e=>e.startsWith('duplicate snapshot ID')));
 assert.ok(checkOwnerPrices(rows.slice(1),catalogue).some(e=>e.startsWith('missing snapshot ID')));
});
