#!/usr/bin/env node
import {inventoryFromSitemap} from '../lib/seo-planning/sitemap-inventory.mjs';
import {checkRenderedMetadata} from '../lib/qa/rendered-indexability.mjs';
const base=process.env.QA_BASE || 'http://127.0.0.1:3000';
try {
 const sm=await fetch(new URL('/sitemap.xml',base),{redirect:'manual'});
 if(sm.status!==200) throw new Error(`sitemap HTTP ${sm.status}`);
 const inventory=inventoryFromSitemap(await sm.text());
 const work=inventory.records.flatMap(r=>Object.values(r.paths).map(path=>({path,paths:r.paths})));
 let i=0; const failures=[];
 await Promise.all(Array.from({length:12},async()=>{
  while(i<work.length){const item=work[i++]; try {
   const response=await fetch(new URL(item.path,base),{redirect:'manual'});
   const errors=checkRenderedMetadata({...item,status:response.status,html:await response.text(),robotsHeader:response.headers.get('x-robots-tag')||''});
   if(errors.length) failures.push(`${item.path}: ${errors.join(', ')}`);
  } catch(error){failures.push(`${item.path}: ${error.message}`)} }
 }));
 failures.sort();
 if(failures.length) throw new Error(`${failures.length} failing routes:\n${failures.join('\n')}`);
 console.log(`PASS: ${work.length} sitemap pages return 200 with canonical, locale alternates and no noindex/none. This does not prove indexing, ranking or content quality.`);
} catch(error) {console.error(error.message);process.exitCode=1;}
