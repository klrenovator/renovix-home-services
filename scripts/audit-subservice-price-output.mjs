#!/usr/bin/env node
// Local rendered-output check; does not establish factual correctness or scope.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import ts from 'typescript';
import { cataloguePrices } from '../lib/seo-planning/metadata-price-review.mjs';

const base = process.env.QA_BASE || 'http://127.0.0.1:3000';
const catalogue = cataloguePrices(readFileSync('data/pricing/pricing.ts','utf8'));
const parse = (path) => ts.createSourceFile(path,readFileSync(path,'utf8'),ts.ScriptTarget.Latest,true);
const prop = (node,key) => node.properties?.find(x => x.name?.getText() === key)?.initializer;
const entries = [];
for (const file of readdirSync('data/sub-services/content').filter(x=>x.endsWith('.ts'))) {
  const tree = parse(`data/sub-services/content/${file}`);
  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const slug=prop(node,'slug')?.text, service=prop(node,'serviceSlug')?.text, price=prop(node,'pricingId')?.text;
      if (slug && service && price) entries.push({slug,service,price});
    }
    ts.forEachChild(node,visit);
  }
  visit(tree);
}
assert.equal(entries.length,51,'expected standalone sub-service count');
assert.equal(new Set(entries.map(e=>e.price)).size,catalogue.size,'pricing ID coverage must be unique');
const tree=parse('data/pricing/index.ts'); let labels;
function visit(node) {
  if (ts.isFunctionDeclaration(node) && node.name?.text === 'getPricingUnitsLabel') {
    function inner(n) { if (ts.isVariableDeclaration(n) && n.name?.getText(tree)==='labels') labels=n.initializer; ts.forEachChild(n,inner); }
    inner(node);
  }
  ts.forEachChild(node,visit);
}
visit(tree); assert.ok(labels,'unit labels');
const jobs=[];
for(const {slug,service,price} of entries) for(const lang of ['en','ms','zh']) jobs.push(async()=>{
  const source=catalogue.get(price); assert.ok(source,`${price} catalogue row`);
  const label=prop(prop(labels,lang),source.unit)?.text; assert.ok(label,`${lang}/${price} unit label`);
  const path=`/${lang}/services/${service}/${slug}/`;
  const response=await fetch(new URL(path,base)); assert.equal(response.status,200,path);
  const html=await response.text();
  const nodes=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m=>{const x=JSON.parse(m[1]);return x['@graph']||[x]});
  const serviceNode=nodes.find(n=>n['@type']==='Service' && n.hasOfferCatalog);
  assert.ok(serviceNode,`${path} service offer`);
  const offer=serviceNode.hasOfferCatalog.itemListElement;
  assert.equal(offer.length,1,`${path} offer count`);
  const spec=offer[0].priceSpecification;
  assert.equal(spec.minPrice,source.startingPrice,`${path} min price`);
  assert.equal(spec.unitText,label,`${path} unit`);
  assert.equal(spec.priceCurrency,'MYR',`${path} currency`);
  assert.equal(spec.maxPrice,undefined,`${path} unapproved range`);
  assert.equal(spec.price,undefined,`${path} fixed price`);
});
for(let i=0;i<jobs.length;i+=12) await Promise.all(jobs.slice(i,i+12).map(job=>job()));
console.log(`PASS: ${jobs.length} localized sub-service schema prices and units match the local catalogue. Not full body-copy, business approval or production verification.`);
