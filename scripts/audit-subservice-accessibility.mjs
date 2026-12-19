#!/usr/bin/env node
import { inventoryFromSitemap } from '../lib/seo-planning/sitemap-inventory.mjs';
import { checkSubserviceLinks } from '../lib/qa/subservice-accessibility.mjs';
const base=process.env.QA_BASE || 'http://127.0.0.1:3000';
try {
  const sitemapResponse=await fetch(`${base}/sitemap.xml`);
  if (!sitemapResponse.ok) throw new Error(`Sitemap HTTP ${sitemapResponse.status}`);
  const inventory=inventoryFromSitemap(await sitemapResponse.text());
  const paths=inventory.records.flatMap(r=>Object.entries(r.paths).map(([lang,path])=>({lang,path})));
  const counts={en:0,ms:0,zh:0}, errors=[];
  let next=0;
  async function worker(){while(next<paths.length){const {lang,path}=paths[next++];const response=await fetch(`${base}${path}`,{redirect:'manual'});if(response.status!==200){errors.push(`${path}: HTTP ${response.status}`);continue;}const result=checkSubserviceLinks(await response.text(),lang);counts[lang]+=result.count;for(const failure of result.failures) errors.push(`${path}: ${failure}`);}}
  await Promise.all(Array.from({length:10},()=>worker()));
  for(const lang of Object.keys(counts)) if(counts[lang]===0) errors.push(`${lang}: no details links found; check labels or coverage`);
  console.log(`Checked ${paths.length} local sitemap pages; details links by language: ${JSON.stringify(counts)}.`);
  if(errors.length){errors.slice(0,20).forEach(e=>console.error(e));console.error(`${errors.length} total failures`);process.exitCode=1;}else console.log('PASS — every matching details link has a target-specific accessible label.');
} catch(error){console.error(`Audit failed: ${error.message}`);process.exitCode=1;}
