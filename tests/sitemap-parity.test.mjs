import test from 'node:test';
import assert from 'node:assert/strict';
import {parseSitemap,compareSitemapEntries} from '../lib/qa/sitemap-parity.mjs';
const xml='<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"><url><loc>https://example.test/en/</loc><lastmod>2026-01-01</lastmod><xhtml:link rel="alternate" hreflang="en-MY" href="https://example.test/en/"/></url></urlset>';
test('metadata parser and comparison detect loss and changes',()=>{
 const rows=parseSitemap(xml,'urlset');assert.deepEqual(compareSitemapEntries(rows,rows),[]);
 assert.equal(compareSitemapEntries(rows,[]).length,1);
 assert.equal(compareSitemapEntries(rows,parseSitemap(xml.replace('2026-01-01','2026-02-01'),'urlset')).length,1);
 assert.equal(compareSitemapEntries(rows,parseSitemap(xml.replace('en-MY','ms-MY'),'urlset')).length,1);
 assert.throws(()=>compareSitemapEntries(rows,[...rows,...rows]),/Duplicate candidate/);
 assert.throws(()=>parseSitemap('<urlset/>','urlset'),/Expected/);
});
