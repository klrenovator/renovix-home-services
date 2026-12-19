#!/usr/bin/env node
import { readFile, realpath } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';
import { allowedClaimSource, validateClaimReview } from '../lib/seo-planning/claim-review.mjs';
try {
  const db = JSON.parse(await readFile('data/seo-planning/claim-review.json', 'utf8'));
  const inventory = JSON.parse(await readFile('data/seo-planning/existing-pages.json', 'utf8'));
  if (!Array.isArray(db.claims)) throw new Error('claims must be an array');
  const root = await realpath('data');
  const files = [...new Set(db.claims.map(claim => claim?.sourceFile).filter(allowedClaimSource))];
  const texts = new Map();
  for (const file of files) {
    const real = await realpath(resolve(file)), rel = relative(root, real);
    if (!rel || rel.startsWith('..') || isAbsolute(rel)) throw new Error(`Source escapes data directory: ${file}`);
    texts.set(file, await readFile(real, 'utf8'));
  }
  const errors = validateClaimReview(db, inventory, texts);
  if (errors.length) throw new Error(errors.join('\n'));
  console.log(`PASS — ${db.claims.length} pending EN/MS/ZH source excerpts match files and local route references.`);
  console.log('Manual review required: checks do not verify live rendering, truth, translation or actual business availability.');
  for (const claim of db.claims) console.log(`${claim.id} [${claim.category}]: ${claim.route} — ${claim.reviewQuestion}`);
} catch (error) { console.error(`Claim queue audit failed: ${error.message}`); process.exitCode = 1; }
