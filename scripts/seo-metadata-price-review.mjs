#!/usr/bin/env node
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { cataloguePrices, metadataPriceLeads } from '../lib/seo-planning/metadata-price-review.mjs';
try {
  const catalogue = cataloguePrices(readFileSync('data/pricing/pricing.ts', 'utf8'));
  const dir = 'data/sub-services/content';
  const files = readdirSync(dir).filter(name => name.endsWith('.ts')).sort();
  const leads = files.flatMap(file => {
    const path = join(dir, file);
    return metadataPriceLeads(readFileSync(path, 'utf8'), path, catalogue);
  });
  const different = leads.filter(lead => lead.differs);
  console.log(`Scanned ${files.length} sub-service files; ${leads.length} localized metadata descriptions contain an RM amount; ${different.length} have no numeric match to their linked catalogue starting price.`);
  for (const lead of different) console.log(`${lead.file}:${lead.line} [${lead.language}] ${lead.slug} (${lead.pricingId}): metadata RM${lead.metadataAmounts.join(', RM')} vs catalogue RM${lead.cataloguePrice} ${lead.catalogueUnit ?? '(unit unspecified)'}`);
  console.log('REVIEW LEADS ONLY: different figures may use different units, scope or products; equal numbers are not price verification. This does not inspect live metadata, body copy, other currencies, dynamic strings or approval.');
} catch (error) {
  console.error(`Metadata review could not run: ${error.message}`);
  process.exitCode = 1;
}
