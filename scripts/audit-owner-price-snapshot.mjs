#!/usr/bin/env node
import {readFileSync} from 'node:fs';
import {cataloguePrices} from '../lib/seo-planning/metadata-price-review.mjs';
import {checkOwnerPrices} from '../lib/seo-planning/owner-price-check.mjs';
try {
 const snapshot=JSON.parse(readFileSync('data/seo-planning/owner-price-snapshot.json','utf8'));
 const catalogue=cataloguePrices(readFileSync('data/pricing/pricing.ts','utf8'));
 const errors=checkOwnerPrices(snapshot.rows,catalogue);
 if(errors.length) throw new Error(errors.join('\n'));
 if(catalogue.get('waterproofing-pu-injection')?.unit!=='per_injection') throw new Error('PU injection unit mismatch');
 console.log(`PASS: ${snapshot.rows.length} snapshot starting amounts and IDs match the local catalogue; PU unit matches owner instruction. Snapshot is not a live sheet sync or scope/inclusions review.`);
} catch(e) {console.error(e.message);process.exitCode=1;}
