#!/usr/bin/env node
import {readFile} from 'node:fs/promises';
import {checkRouteDecisions} from '../lib/seo-planning/opportunity-route-decisions.mjs';
try {
 const read = async name => JSON.parse(await readFile(`data/seo-planning/${name}.json`,'utf8'));
 const [opportunities, decisions, inventory] = await Promise.all(['opportunities','opportunity-route-decisions','existing-pages'].map(read));
 const errors = checkRouteDecisions(opportunities, decisions, inventory);
 if (errors.length) throw new Error(errors.join('\n'));
 const counts = Object.fromEntries(['published','existing','investigate'].map(k=>[k,decisions.filter(r=>r.decision===k).length]));
 console.log('Local editorial triage only; not live indexing, professional review, search demand or release approval.');
 console.log(JSON.stringify(counts));
 for(const d of decisions) console.log(`${d.id}: ${d.decision} → ${d.target}`);
} catch(error) { console.error(error.message); process.exitCode=1; }
