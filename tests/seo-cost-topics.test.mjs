import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCostTopics, summarizeCostTopics } from '../lib/seo-planning/cost-topics.mjs';
const sitemap={records:[{paths:{en:'/en/blog/example/'}}]};
function sample(){return {source:'brief',topics:[{id:'cost:example',kind:'cost',title:'Example cost',relatedExisting:['/en/blog/example/'],decisionFactors:['Scope','Access'],searchDemand:null,researchStatus:'unknown',status:'planned',priceStatus:'no_new_price',notes:'Needs review'}]};}
test('planned topics carry no price or verified demand',()=>{const d=sample();assert.deepEqual(validateCostTopics(d,sitemap),[]);assert.equal(summarizeCostTopics(d).unresearched,1);});
test('prices, unsourced volume and non-existing links are rejected',()=>{const d=sample(), t=d.topics[0];t.price=100;t.searchDemand=42;t.relatedExisting=['/en/missing/'];const e=validateCostTopics(d,sitemap).join();assert.match(e,/no prices/);assert.match(e,/demand must remain null/);assert.match(e,/unknown existing route/);});
test('research evidence requires source and valid date',()=>{const d=sample(),t=d.topics[0];t.researchStatus='researched';t.research={source:'',observedOn:'2026-02-30'};assert.match(validateCostTopics(d,sitemap).join(),/research needs/);t.research={source:'source',observedOn:'2026-12-09'};assert.deepEqual(validateCostTopics(d,sitemap),[]);});
