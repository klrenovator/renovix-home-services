#!/usr/bin/env node
import {readFileSync} from 'node:fs';
import {partitionInventory} from '../lib/seo-planning/sitemap-partition.mjs';
try {
 const inventory=JSON.parse(readFileSync('data/seo-planning/existing-pages.json','utf8'));
 const buckets=partitionInventory(inventory);
 for(const bucket of buckets) console.log(`${bucket.id}: ${bucket.rows.length}`);
 console.log(`Rehearsal only: ${buckets.length} non-empty buckets, ${buckets.reduce((sum,b)=>sum+b.rows.length,0)} canonical paths. No public sitemap changed.`);
} catch(e){console.error(e.message);process.exitCode=1;}
