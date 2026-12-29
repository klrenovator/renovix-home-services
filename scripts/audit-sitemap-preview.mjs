#!/usr/bin/env node
import {parseSitemap,compareSitemapEntries} from '../lib/qa/sitemap-parity.mjs';
import {inventoryFromSitemap} from '../lib/seo-planning/sitemap-inventory.mjs';
const base=process.env.QA_BASE || 'http://127.0.0.1:3000';
const origin='https://renovixhomeservices.my';
try {
 const get=async(path,preview=false)=>{const r=await fetch(new URL(path,base),{redirect:'manual'});if(r.status!==200)throw Error(`${path}: HTTP ${r.status}`);if(!r.headers.get('content-type')?.includes('xml'))throw Error(`${path}: not XML`);if(preview&&!/noindex/i.test(r.headers.get('x-robots-tag')||''))throw Error(`${path}: preview lacks noindex`);return await r.text()};
 const xml=await get('/sitemap.xml'), old=parseSitemap(xml,'urlset');
 inventoryFromSitemap(xml);
 const index=parseSitemap(await get('/sitemap-preview-index.xml',true),'sitemapindex');
 const seen=new Set(), children=[];
 for(const entry of index){const url=new URL(entry.loc);if(url.origin!==origin || !/^\/sitemap-preview\/[a-z-]+-[1-9]\d*\.xml$/.test(url.pathname) || url.search || url.hash)throw Error(`Invalid child: ${entry.loc}`);if(seen.has(entry.loc))throw Error(`Duplicate child: ${entry.loc}`);seen.add(entry.loc);children.push(await get(url.pathname,true));}
 const all=children.flatMap(x=>parseSitemap(x,'urlset'));
 const errors=compareSitemapEntries(old,all);if(errors.length)throw Error(errors.join('\n'));
 // Existing parser checks self and reciprocal alternates, duplicate paths and host.
 const inner=children.map(x=>x.replace(/^.*?<urlset\b[^>]*>/s,'').replace(/<\/urlset>\s*$/,'')).join('');
 const candidate=`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${inner}</urlset>`;
 const inv=inventoryFromSitemap(candidate);
 console.log(`PASS: ${index.length} preview child sitemaps preserve ${inv.urlCount} URLs, dates, frequencies, priorities and alternate sets. Preview is noindex and compared against the legacy sitemap; no production state is implied.`);
} catch(e){console.error(e.message);process.exitCode=1;}
