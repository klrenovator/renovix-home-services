#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { collectCandidates, buildOverlapReport } from '../lib/seo-planning/overlap-review.mjs';
import { buildWorkBatches, renderWorkBatches } from '../lib/seo-planning/work-batches.mjs';
import { validateInventory } from '../lib/seo-planning/workflow.mjs';
import { validateTaxonomy } from '../lib/seo-planning/taxonomy.mjs';
import { validateProblems } from '../lib/seo-planning/problem-library.mjs';
import { validateLocations } from '../lib/seo-planning/location-planning.mjs';
import { validateCostTopics } from '../lib/seo-planning/cost-topics.mjs';
import { validatePropertyTopics } from '../lib/seo-planning/property-topics.mjs';
import { validateRouteCollisions } from '../lib/seo-planning/route-collisions.mjs';
const read = async name => JSON.parse(await readFile(`data/seo-planning/${name}.json`, 'utf8'));
try {
  const [opportunities, problems, taxonomy, locations, costs, properties, inventory, reviews] = await Promise.all(['opportunities','problem-library','service-taxonomy','location-opportunities','cost-comparison-topics','property-topics','existing-pages','overlap-reviews'].map(read));
  const errors = [...validateInventory(opportunities), ...validateRouteCollisions(opportunities, inventory), ...validateProblems(problems, inventory), ...validateTaxonomy(taxonomy, inventory), ...validateLocations(locations, inventory), ...validateCostTopics(costs, inventory), ...validatePropertyTopics(properties, inventory)];
  if (errors.length) throw new Error(errors.join('\n'));
  const candidates = collectCandidates({ opportunities, problems, taxonomy, locations, costs, properties });
  const report = buildOverlapReport(candidates, inventory, reviews);
  if (report.errors.length) throw new Error(report.errors.join('\n'));
  const model = buildWorkBatches(candidates, report);
  await writeFile('docs/enterprise-seo/work-batches.html', renderWorkBatches(model));
  console.log('Generated offline work batches; no editorial decision, publication or indexing.');
  console.log(JSON.stringify(model.counts, null, 2));
} catch (error) { console.error(`Work batches failed: ${error.message}`); process.exitCode = 1; }
