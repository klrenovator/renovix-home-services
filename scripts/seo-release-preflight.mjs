#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { collectCandidates, buildOverlapReport } from '../lib/seo-planning/overlap-review.mjs';
import { releasePreflight } from '../lib/seo-planning/release-preflight.mjs';

const read = async name => JSON.parse(await readFile(`data/seo-planning/${name}.json`, 'utf8'));
try {
  const allowed = new Set(['--json', '--strict']);
  if (process.argv.slice(2).some(arg => !allowed.has(arg))) throw new Error('Supported flags: --json, --strict');
  const [opportunities, problems, taxonomy, locations, costs, properties, inventory, reviews, evidence] = await Promise.all(['opportunities', 'problem-library', 'service-taxonomy', 'location-opportunities', 'cost-comparison-topics', 'property-topics', 'existing-pages', 'overlap-reviews', 'research-evidence'].map(read));
  const candidates = collectCandidates({ opportunities, problems, taxonomy, locations, costs, properties });
  const overlap = buildOverlapReport(candidates, inventory, reviews);
  const result = releasePreflight({ opportunities, inventory, evidence, overlap });
  if (result.errors.length) throw new Error(result.errors.join('\n'));
  const totals = { records: result.records.length, blocked: result.records.filter(r => !r.readyForFurtherReview).length, declaredReadyForFurtherReview: result.records.filter(r => r.readyForFurtherReview).length };
  const output = { disclaimer: 'Offline declarations only; not approval, publication, indexing, live checks or verification of evidence.', totals, records: result.records };
  if (process.argv.includes('--json')) console.log(JSON.stringify(output, null, 2));
  else {
    console.log(output.disclaimer);
    console.log(`Planning records: ${totals.records}; blocked: ${totals.blocked}; declared ready for further review: ${totals.declaredReadyForFurtherReview}`);
    for (const row of result.records) console.log(`${row.id}: ${row.blockers.length ? row.blockers.join(', ') : 'declared ready for further review; independent verification required'}`);
  }
  if (process.argv.includes('--strict') && totals.blocked) process.exitCode = 1;
} catch (error) { console.error(`Release preflight failed: ${error.message}`); process.exitCode = 1; }
