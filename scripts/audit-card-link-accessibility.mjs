#!/usr/bin/env node
import { inventoryFromSitemap } from '../lib/seo-planning/sitemap-inventory.mjs';
import { checkCardLinks } from '../lib/qa/card-link-accessibility.mjs';
const base = process.env.QA_BASE || 'http://127.0.0.1:3000';
try {
  const response = await fetch(`${base}/sitemap.xml`);
  if (!response.ok) throw new Error(`Sitemap HTTP ${response.status}`);
  const inventory = inventoryFromSitemap(await response.text());
  const tasks = inventory.records.flatMap(record => Object.entries(record.paths).flatMap(([lang, path]) => {
    const kind = ['location', 'region'].includes(record.category) ? 'project' : record.category === 'service' ? 'pricing' : path === `/${lang}/services/` ? 'service' : null;
    return kind ? [{ lang, path, kind }] : [];
  }));
  const counts = Object.fromEntries(['en', 'ms', 'zh'].flatMap(lang => ['project', 'pricing', 'service'].map(kind => [`${lang}:${kind}`, 0])));
  const errors = []; let next = 0;
  async function worker() {
    while (next < tasks.length) {
      const { lang, path, kind } = tasks[next++];
      const res = await fetch(`${base}${path}`, { redirect: 'manual' });
      if (res.status !== 200) { errors.push(`${path}: HTTP ${res.status}`); continue; }
      const result = checkCardLinks(await res.text(), lang, kind);
      counts[`${lang}:${kind}`] += result.count;
      result.failures.forEach(error => errors.push(`${path}: ${error}`));
    }
  }
  await Promise.all(Array.from({ length: 10 }, worker));
  for (const [key, count] of Object.entries(counts)) {
    if (!count && !key.endsWith(':project')) errors.push(`${key}: no matching links checked`);
    if (!count && key.endsWith(':project')) console.log(`${key}: no rendered links; project labels were not verified by this crawl.`);
  }
  console.log(`Checked ${tasks.length} local pages; matching standalone links: ${JSON.stringify(counts)}`);
  if (errors.length) { errors.slice(0, 30).forEach(error => console.error(error)); console.error(`${errors.length} total errors`); process.exitCode = 1; }
  else console.log('PASS — matching standalone links include an action and target in their accessible labels.');
} catch (error) { console.error(error.message); process.exitCode = 1; }
