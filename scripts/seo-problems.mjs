#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { validateProblems, summarizeProblems } from '../lib/seo-planning/problem-library.mjs';
try {
  const library = JSON.parse(await readFile('data/seo-planning/problem-library.json', 'utf8'));
  const sitemap = JSON.parse(await readFile('data/seo-planning/existing-pages.json', 'utf8'));
  const errors = validateProblems(library, sitemap);
  if (errors.length) throw new Error(errors.join('\n'));
  const rows = summarizeProblems(library);
  console.log('Editorial problem backlog — not approved pages or diagnoses');
  console.table(rows);
  console.log(`Total topics: ${rows.reduce((sum, row) => sum + row.topics, 0)}; related routes require editorial intent review.`);
} catch (error) { console.error(`Problem library failed: ${error.message}`); process.exitCode = 1; }
