#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { summarize, validateInventory, publicationReadiness } from '../lib/seo-planning/workflow.mjs';
const path = process.argv[2] ?? 'data/seo-planning/opportunities.json';
try {
  const records = JSON.parse(await readFile(path, 'utf8'));
  if (!Array.isArray(records)) throw new Error('Inventory must be a JSON array');
  const errors = validateInventory(records);
  if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
  else {
    console.log('OFFLINE PLANNING DASHBOARD — inventory only; not live site, GSC, or publication data');
    console.log(JSON.stringify(summarize(records), null, 2));
    const targets = new Map();
    for (const record of records) if (record.existingTarget) {
      targets.set(record.existingTarget, [...(targets.get(record.existingTarget) ?? []), record.id]);
    }
    for (const [target, ids] of targets) if (ids.length > 1) {
      console.log(`OVERLAP REVIEW: ${target} <- ${ids.join(', ')} (shared target does not prove duplicate intent)`);
    }
    for (const record of records) {
      const result = publicationReadiness(record);
      console.log(`- ${record.id}: ${record.status}; ${result.ready ? 'review gates passed' : `${result.errors.length} review requirements outstanding`}`);
    }
  }
} catch (error) { console.error(error.message); process.exitCode = 1; }
