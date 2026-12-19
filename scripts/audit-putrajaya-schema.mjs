#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { checkAreaSchema } from '../lib/qa/putrajaya-schema.mjs';
try {
  const issues=[];
  for(const lang of ['en','ms','zh']) for(const slug of ['putrajaya','petaling-jaya']) {
    const html=await readFile(`.next/server/app/${lang}/areas/selangor/${slug}.html`,'utf8');
    issues.push(...checkAreaSchema(html,lang,slug));
  }
  if(issues.length) throw new Error(issues.join('\n'));
  console.log('PASS — 6 local built pages preserve canonical URLs; Putrajaya has no false Selangor containment and Petaling Jaya retains it.');
} catch(error){console.error(`Audit failed: ${error.message}`);process.exitCode=1;}
