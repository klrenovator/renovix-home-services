#!/usr/bin/env node
import { readFile, realpath } from 'node:fs/promises';
import { resolve, relative, isAbsolute, extname } from 'node:path';
import { auditEnglishDraft } from '../lib/seo-planning/draft-audit.mjs';
import { validateInventory } from '../lib/seo-planning/workflow.mjs';
import { checkExistingTargets } from '../lib/seo-planning/sitemap-inventory.mjs';
import { validateRouteCollisions } from '../lib/seo-planning/route-collisions.mjs';
try {
  const records=JSON.parse(await readFile('data/seo-planning/opportunities.json','utf8'));
  const snapshot=JSON.parse(await readFile('data/seo-planning/existing-pages.json','utf8'));
  const errors=[...validateInventory(records),...checkExistingTargets(records,snapshot),...validateRouteCollisions(records,snapshot)];
  const paths=new Set(snapshot.records.flatMap(r=>Object.values(r.paths)));
  const root=await realpath(resolve('data/seo-planning/drafts')); let count=0;
  for(const record of records) {
    const ref=record.locales?.en?.contentRef;
    if(!ref) continue;
    if(typeof ref!=='string'){errors.push(`${record.id}: invalid draft reference`);continue;}
    let file;
    try{file=await realpath(resolve(ref));}catch{errors.push(`${record.id}: draft file missing`);continue;}
    const relativePath=relative(root,file);
    if(!relativePath || relativePath.startsWith('..') || isAbsolute(relativePath) || extname(file)!=='.md'){errors.push(`${record.id}: draft reference outside draft directory`);continue;}
    const result=auditEnglishDraft(await readFile(file,'utf8'),paths);count++;
    errors.push(...result.issues.map(issue=>`${record.id}: ${issue}`));
  }
  if(errors.length) throw new Error(errors.join('\n'));
  console.log(`PASS — ${count} English draft files have unpublished notices and valid local inventory links; no hardcoded RM/MYR figures detected.`);
  console.log('Mechanical checks only: neither fact accuracy, distinct intent, professional review, nor readiness for publication is established.');
} catch(error){console.error(`Draft audit failed: ${error.message}`);process.exitCode=1;}
