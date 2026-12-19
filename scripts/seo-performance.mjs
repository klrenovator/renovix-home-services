#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { analyzePerformance } from '../lib/seo-planning/performance.mjs';

try {
  const path = process.argv[2];
  if (!path || process.argv.length !== 3) throw new Error('Usage: npm run seo:performance -- <export.json>');
  const input = JSON.parse(await readFile(path, 'utf8'));
  const inventory = JSON.parse(await readFile('data/seo-planning/existing-pages.json', 'utf8'));
  const result = analyzePerformance(input, inventory);
  if (result.errors.length) throw new Error(result.errors.join('\n'));
  console.log('OFFLINE PAGE PERFORMANCE — supplied observations only, not index status or search volume');
  console.log(JSON.stringify(result, null, 2));
  if (!result.completeExport) console.log('WARNING: export is incomplete or filtered; rows are not site-wide totals.');
  console.log('Review intent, content and context manually; no changes to publication or indexing were made.');
} catch (error) { console.error(error.message); process.exitCode = 1; }
