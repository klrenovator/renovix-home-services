#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { validateResearchEvidence, summarizeResearchEvidence } from '../lib/seo-planning/research-evidence.mjs';
try {
  const [entries, opportunities] = await Promise.all(['research-evidence','opportunities'].map(async name => JSON.parse(await readFile(`data/seo-planning/${name}.json`, 'utf8'))));
  const errors = validateResearchEvidence(entries, opportunities);
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('Research evidence declarations — human verification required; no publication or indexing action');
  console.log(JSON.stringify(summarizeResearchEvidence(entries), null, 2));
} catch (error) { console.error(`Research evidence invalid: ${error.message}`); process.exitCode = 1; }
