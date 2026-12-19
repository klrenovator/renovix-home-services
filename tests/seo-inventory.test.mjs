import test from 'node:test';
import assert from 'node:assert/strict';
import { inventoryFromSitemap, checkExistingTargets } from '../lib/seo-planning/sitemap-inventory.mjs';
const host = 'https://renovixhomeservices.my';
function xml(entries) {
  return `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.map(({path, links}) => `<url><loc>${host}${path}</loc>${Object.entries(links).map(([tag, value]) => `<xhtml:link rel="alternate" hreflang="${tag}" href="${host}${value}"/>`).join('')}</url>`).join('')}</urlset>`;
}
const links = { 'en-MY':'/en/services/tile/', 'ms-MY':'/ms/perkhidmatan/jubin/', 'zh-MY':'/zh/services/tile/' };
const entries = Object.values(links).map(path => ({path, links}));
test('groups by reciprocal hreflang, including different localized slugs', () => {
  const result = inventoryFromSitemap(xml(entries));
  assert.equal(result.masterGroups, 1); assert.equal(result.urlCount, 3); assert.equal(result.records[0].category, 'service');
  assert.equal(result.records[0].paths.ms, '/ms/perkhidmatan/jubin/');
  assert.deepEqual(checkExistingTargets([{id:'x', existingTarget:'/en/services/tile/'}], result), []);
  assert.equal(checkExistingTargets([{id:'x', existingTarget:'/en/missing/'}], result).length, 1);
});
test('rejects duplicate, missing, non-reciprocal, malformed or off-host entries', () => {
  assert.throws(() => inventoryFromSitemap(xml([...entries, entries[0]])), /Duplicate sitemap URL/);
  assert.throws(() => inventoryFromSitemap(xml(entries.slice(0, 2))), /Missing or invalid/);
  assert.throws(() => inventoryFromSitemap(xml([entries[0], {...entries[1], links: {'ms-MY':links['ms-MY']}}, entries[2]])), /Non-reciprocal/);
  assert.throws(() => inventoryFromSitemap('<urlset>'), /urlset/);
  assert.throws(() => inventoryFromSitemap(xml(entries).replace(`${host}/en/services/tile/`, 'https://example.com/en/services/tile/')), /Invalid canonical/);
});
test('allows genuinely untranslated singleton, only with self alternate', () => {
  const single = {path:'/en/about/',links:{'en-MY':'/en/about/'}};
  assert.equal(inventoryFromSitemap(xml([single])).masterGroups,1);
  assert.throws(() => inventoryFromSitemap(xml([{...single, links:{}}])), /self alternate/);
});
