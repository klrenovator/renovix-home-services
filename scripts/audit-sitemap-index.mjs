#!/usr/bin/env node
import {parseSitemap,compareSitemapEntries} from '../lib/qa/sitemap-parity.mjs';
import {inventoryFromSitemap} from '../lib/seo-planning/sitemap-inventory.mjs';
const base=process.env.QA_BASE || 'http://127.0.0.1:3000';
const origin='https://renovixhomeservices.my';
try {
 const get=async(path)=>{const r=await fetch(new URL(path,base),{redirect:'manual'});if(r.status!==200)throw Error(`${path}: HTTP ${r.status}`);if(!r.headers.get('content-type')?.includes('xml'))throw Error(`${path}: not XML`);if(/\b(?:noindex|none)\b/i.test(r.headers.get('x-robots-tag')||''))throw Error(`${path}: noindex`);return await r.text()};
 const robots=await fetch(new URL('/robots.txt',base),{redirect:'manual'});
 if(robots.status!==200||!(await robots.text()).includes(`Sitemap: ${origin}/sitemap-index.xml`))throw Error('robots does not name sitemap index');
 const original=await get('/sitemap.xml'), before=parseSitemap(original,'urlset');inventoryFromSitemap(original);
 const index=parseSitemap(await get('/sitemap-index.xml'),'sitemapindex');
 const seen=new Set(), children=[];
 for(const entry of index){const url=new URL(entry.loc);if(url.origin!==origin||!/^\/sitemaps\/[a-z-]+-[1-9]\d*\.xml$/.test(url.pathname)||url.search||url.hash)throw Error(`Invalid child ${entry.loc}`);if(seen.has(entry.loc))throw Error(`Duplicate child ${entry.loc}`);seen.add(entry.loc);children.push(await get(url.pathname));}
 const after=children.flatMap(x=>parseSitemap(x,'urlset'));
 const errors=compareSitemapEntries(before,after);if(errors.length)throw Error(errors.join('\n'));
 const inner=children.map(x=>x.replace(/^.*?<urlset\b[^>]*>/s,'').replace(/<\/urlset>\s*$/,'')).join('');
 const combined=`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${inner}</urlset>`;
 const inventory=inventoryFromSitemap(combined);
 for(const lang of ['en','ms','zh']){const res=await fetch(new URL(`/sitemap/${lang}.xml`,base),{redirect:'manual'});if(![301,308].includes(res.status)||res.headers.get('location')!=='/sitemap.xml')throw Error(`Legacy ${lang} redirect changed`);}
 const bad=await fetch(new URL('/sitemaps/invalid-en-1.xml',base),{redirect:'manual'});if(bad.status!==404)throw Error('Unknown child should return 404');
 console.log(`PASS: robots names index; ${index.length} children preserve all ${inventory.urlCount} legacy URLs, dates and alternates. Legacy sitemap and redirects work. No indexing claim.`);
} catch(e){console.error(e.message);process.exitCode=1;}
