#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { inspectReviewDictionary } from '../lib/seo-planning/testimonial-inventory.mjs';
try {
  for (const lang of ['en', 'ms', 'zh']) {
    const info = inspectReviewDictionary(await readFile(`i18n/${lang}.ts`, 'utf8'), lang);
    console.log(`${lang}: ${info.entries} entries, ${info.complete} with name/area/service/quote fields; attribution: ${info.attribution}`);
    if (info.entries !== info.complete) throw new Error(`${lang}: incomplete static entry`);
  }
  console.log('REVIEW REQUIRED — source structure does not verify review provenance, consent, attribution, current Google profile status, translation or live production.');
} catch (error) { console.error(`Testimonial inventory failed: ${error.message}`); process.exitCode = 1; }
