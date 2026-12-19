#!/usr/bin/env node
import { readFile, writeFile, realpath } from 'node:fs/promises';
import { resolve, relative, isAbsolute, extname } from 'node:path';
import { dashboardModel, renderDashboard } from '../lib/seo-planning/dashboard.mjs';
import { inventoryFromSitemap } from '../lib/seo-planning/sitemap-inventory.mjs';
import { LANGUAGES } from '../lib/seo-planning/workflow.mjs';
const base = 'data/seo-planning';
const read = async name => JSON.parse(await readFile(`${base}/${name}.json`,'utf8'));
try {
  const [opportunities,existing,taxonomy,problems,locations,costs,properties,researchEvidence,xml] = await Promise.all([
    read('opportunities'),read('existing-pages'),read('service-taxonomy'),read('problem-library'),read('location-opportunities'),read('cost-comparison-topics'),read('property-topics'),read('research-evidence'),readFile('.next/server/app/sitemap.xml.body','utf8'),
  ]);
  if (JSON.stringify(inventoryFromSitemap(xml)) !== JSON.stringify(existing)) throw new Error('Saved sitemap inventory differs from local build. Run npm run seo:existing-inventory first.');
  // Resolve actual paths, including symlinks. Do not read or link files outside the draft directory.
  const root = await realpath(resolve(base, 'drafts'));
  for (const item of opportunities) for (const lang of LANGUAGES) {
    const ref = item.locales?.[lang]?.contentRef;
    if (!ref) continue;
    if (typeof ref !== 'string') throw new Error(`${item.id}/${lang}: invalid content reference`);
    const file = await realpath(resolve(ref));
    const rel = relative(root,file);
    if (!rel || rel.startsWith('..') || isAbsolute(rel) || extname(file).toLowerCase() !== '.md') throw new Error(`${item.id}/${lang}: content must be a markdown file under the drafts directory`);
    if (!(await readFile(file,'utf8')).trim()) throw new Error(`${item.id}/${lang}: draft is empty`);
  }
  const model = dashboardModel({opportunities,existing,taxonomy,problems,locations,costs,properties,researchEvidence});
  await writeFile('docs/enterprise-seo/dashboard.html',renderDashboard(model),'utf8');
  console.log(`Offline report created: docs/enterprise-seo/dashboard.html (${model.opportunities.length} planning records). No publication or indexing performed.`);
} catch (error) { console.error(`Dashboard not generated: ${error.message}`); process.exitCode=1; }
