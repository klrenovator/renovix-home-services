#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { collectCandidates, buildOverlapReport } from '../lib/seo-planning/overlap-review.mjs';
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
  const report = buildOverlapReport(collectCandidates({ opportunities, problems, taxonomy, locations, costs, properties }), inventory, reviews);
  if (report.errors.length) throw new Error(report.errors.join('\n'));
  console.log('Shared local-route review queue — not semantic duplicate detection, live indexing or publication approval.');
  console.log(`Candidates ${report.candidates}; without explicit route ${report.withoutRouteReference}; shared-route clusters ${report.clusters.length}; current recorded reviews ${report.clusters.filter(c => c.review && !c.reviewOutdated).length}; outdated reviews ${report.clusters.filter(c => c.reviewOutdated).length}.`);
  for (const cluster of report.clusters) {
    console.log(`\n${cluster.path} — ${cluster.review ? (cluster.reviewOutdated ? 'REVIEW OUTDATED' : `DECLARED ${cluster.review.decision}`) : 'REVIEW NEEDED'}`);
    for (const candidate of cluster.candidates) console.log(`  ${candidate.key} — ${candidate.title}`);
  }
} catch (error) { console.error(`Overlap review failed: ${error.message}`); process.exitCode = 1; }
