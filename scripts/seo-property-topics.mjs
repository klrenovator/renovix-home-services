#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { validatePropertyTopics, summarizePropertyTopics } from '../lib/seo-planning/property-topics.mjs';
try {
  const db = JSON.parse(await readFile('data/seo-planning/property-topics.json', 'utf8'));
  const inventory = JSON.parse(await readFile('data/seo-planning/existing-pages.json', 'utf8'));
  const errors = validatePropertyTopics(db, inventory);
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('Property research topics — overlapping candidates, not approved or published pages');
  console.log(JSON.stringify(summarizePropertyTopics(db), null, 2));
} catch (error) { console.error(`Property topic validation failed: ${error.message}`); process.exitCode = 1; }
