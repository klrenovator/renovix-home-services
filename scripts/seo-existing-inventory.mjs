#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { inventoryFromSitemap, checkExistingTargets } from '../lib/seo-planning/sitemap-inventory.mjs';
import { validateRouteCollisions } from '../lib/seo-planning/route-collisions.mjs';
try {
  const xml = await readFile('.next/server/app/sitemap.xml.body', 'utf8');
  const snapshot = inventoryFromSitemap(xml);
  const opportunities = JSON.parse(await readFile('data/seo-planning/opportunities.json', 'utf8'));
  const errors = [...checkExistingTargets(opportunities, snapshot), ...validateRouteCollisions(opportunities, snapshot)];
  if (errors.length) throw new Error(errors.join('\n'));
  await writeFile('data/seo-planning/existing-pages.json', JSON.stringify(snapshot, null, 2) + '\n');
  const categories = {};
  for (const page of snapshot.records) categories[page.category] = (categories[page.category] ?? 0) + 1;
  console.log(`Local sitemap: ${snapshot.masterGroups} grouped routes, ${snapshot.urlCount} URLs; not live indexing.`);
  console.log(categories);
  console.log(`Validated ${opportunities.filter(record => record.existingTarget).length} candidate target references.`);
} catch (error) { console.error(`Inventory failed: ${error.message}`); process.exitCode = 1; }
