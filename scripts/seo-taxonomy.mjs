#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { validateTaxonomy, taxonomySummary } from '../lib/seo-planning/taxonomy.mjs';
try {
  const taxonomy = JSON.parse(await readFile('data/seo-planning/service-taxonomy.json', 'utf8'));
  const snapshot = JSON.parse(await readFile('data/seo-planning/existing-pages.json', 'utf8'));
  const errors = validateTaxonomy(taxonomy, snapshot);
  if (errors.length) throw new Error(errors.join('\n'));
  const rows = taxonomySummary(taxonomy);
  console.log('Planning taxonomy — terms are NOT approved services or new pages');
  console.table(rows);
  console.log(`Categories: ${rows.length}; total items: ${rows.reduce((sum, row) => sum + row.total, 0)}`);
} catch (error) { console.error(`Taxonomy failed: ${error.message}`); process.exitCode = 1; }
