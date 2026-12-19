#!/usr/bin/env node
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { BRIEF_TYPES, renderEditorialBrief } from '../lib/seo-planning/editorial-briefs.mjs';
import { validateInventory } from '../lib/seo-planning/workflow.mjs';
import { checkExistingTargets } from '../lib/seo-planning/sitemap-inventory.mjs';
try {
  const [id, type] = process.argv.slice(2);
  if (!id || !type || process.argv.length !== 4) throw new Error(`Usage: npm run seo:brief -- <opportunity-id> <type>\nTypes: ${Object.keys(BRIEF_TYPES).join(', ')}`);
  const records = JSON.parse(await readFile('data/seo-planning/opportunities.json', 'utf8'));
  const sitemap = JSON.parse(await readFile('data/seo-planning/existing-pages.json', 'utf8'));
  const errors = [...validateInventory(records), ...checkExistingTargets(records,sitemap)];
  if (errors.length) throw new Error(errors.join('\n'));
  const record = records.find(item => item.id === id);
  if (!record) throw new Error(`Unknown opportunity: ${id}`);
  const brief = renderEditorialBrief(record,type);
  const folder = 'data/seo-planning/briefs';
  await mkdir(folder,{recursive:true});
  const output = join(folder,`${record.id}.md`);
  await writeFile(output,brief,{encoding:'utf8',flag:'wx'});
  console.log(`Created ${output}. This is not a published page.`);
} catch (error) { console.error(`Brief not created: ${error.code === 'EEXIST' ? 'file already exists; no existing content was overwritten' : error.message}`); process.exitCode=1; }
