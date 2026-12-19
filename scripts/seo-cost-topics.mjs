#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { validateCostTopics, summarizeCostTopics } from '../lib/seo-planning/cost-topics.mjs';
try {
  const db = JSON.parse(await readFile('data/seo-planning/cost-comparison-topics.json','utf8'));
  const sitemap = JSON.parse(await readFile('data/seo-planning/existing-pages.json','utf8'));
  const errors = validateCostTopics(db, sitemap);
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('Cost and comparison topic planning — no new prices or pages published');
  console.log(JSON.stringify(summarizeCostTopics(db),null,2));
} catch (error) { console.error(`Cost topic validation failed: ${error.message}`); process.exitCode=1; }
