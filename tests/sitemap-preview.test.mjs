import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const source=readFileSync('lib/sitemap-buckets.ts','utf8');
const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020}}).outputText.replace('import { siteConfig } from "@/data/site";', 'const siteConfig={url:"https://renovixhomeservices.my"};');
const {buildSitemapBuckets,renderSitemapChild,renderPreviewIndex,renderSitemapIndex}=await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
const row=url=>({url,lastModified:'2026-12-09',changeFrequency:'monthly',priority:0.6,alternates:{languages:{'en-MY':url,'x-default':url}}});
test('partition handles categories, stable sorting and chunks exceeding 5,000',()=>{
 const rows=Array.from({length:5001},(_,i)=>row(`https://renovixhomeservices.my/en/blog/item-${i}/`));
 rows.push(row('https://renovixhomeservices.my/ms/areas/selangor/klang/'));
 const b=buildSitemapBuckets(rows);
 assert.equal(b.get('article-en-1.xml').length,5000);
 assert.equal(b.get('article-en-2.xml').length,1);
 assert.equal(b.get('location-ms-1.xml').length,1);
 assert.ok(renderPreviewIndex(b).includes('/sitemap-preview/article-en-2.xml'));
});
test('duplicate and invalid canonical URLs rejected',()=>{
 const a=row('https://renovixhomeservices.my/en/blog/item/');
 assert.throws(()=>buildSitemapBuckets([a,a]),/Duplicate/);
 assert.throws(()=>buildSitemapBuckets([row('https://example.com/en/')]),/Invalid sitemap URL/);
 assert.throws(()=>buildSitemapBuckets([row('https://renovixhomeservices.my/en/test/?a=1')]),/Invalid sitemap URL/);
 assert.throws(()=>buildSitemapBuckets([row('https://renovixhomeservices.my/xx/test/')]),/Unknown locale/);
});
test('XML escapes attribute values and rejects empty child',()=>{
 const xml=renderSitemapChild([{...row('https://renovixhomeservices.my/en/a/'),alternates:{languages:{'x-default':'https://renovixhomeservices.my/en/a/?x=1&y=2'}}}]);
 assert.ok(xml.includes('x=1&amp;y=2'));assert.throws(()=>renderSitemapChild([]),/Invalid child/);
});

test('production index emits only production child paths',()=>{
 const b=buildSitemapBuckets([row('https://renovixhomeservices.my/en/blog/item/')]);
 const xml=renderSitemapIndex(b,'sitemaps');
 assert.ok(xml.includes('https://renovixhomeservices.my/sitemaps/article-en-1.xml'));
 assert.ok(!xml.includes('/sitemap-preview/'));
});
