#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { validateLocations, summarizeLocations } from '../lib/seo-planning/location-planning.mjs';
try {
  const database = JSON.parse(await readFile('data/seo-planning/location-opportunities.json','utf8'));
  const sitemap = JSON.parse(await readFile('data/seo-planning/existing-pages.json','utf8'));
  const errors = validateLocations(database,sitemap);
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('LOCATION PLANNING — source data and local routes, not coverage confirmation or published new pages');
  console.log(JSON.stringify(summarizeLocations(database),null,2));
  for (const item of database.locations.filter(l => l.relatedExisting.length !== 1 || l.notes.length)) console.log(`${item.name}: ${item.relatedExisting.join(', ') || 'unmapped'}; ${item.notes.join(' ')}`);
} catch (error) { console.error(`Location planning failed: ${error.message}`); process.exitCode = 1; }
