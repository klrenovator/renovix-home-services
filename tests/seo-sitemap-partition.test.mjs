import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {partitionInventory} from '../lib/seo-planning/sitemap-partition.mjs';
const inventory=JSON.parse(readFileSync('data/seo-planning/existing-pages.json','utf8'));
test('partition is deterministic, preserves every path and full alternate group',()=>{
 const buckets=partitionInventory(inventory);
 assert.deepEqual(buckets,partitionInventory(inventory));
 const rows=buckets.flatMap(b=>b.rows);
 assert.equal(rows.length,inventory.urlCount);
 assert.equal(new Set(rows.map(r=>r.path)).size,inventory.urlCount);
 for(const record of inventory.records) for(const path of Object.values(record.paths)) assert.deepEqual(rows.find(r=>r.path===path)?.alternates,record.paths);
});
test('partition rejects duplicates, invalid locales and mismatched counts',()=>{
 assert.throws(()=>partitionInventory({...inventory,records:[...inventory.records,inventory.records[0]]}),/Duplicate/);
 assert.throws(()=>partitionInventory({records:[{category:'article',paths:{en:'/ms/wrong/'}}]}),/Invalid canonical/);
 assert.throws(()=>partitionInventory({...inventory,urlCount:0}),/count mismatch/);
});
