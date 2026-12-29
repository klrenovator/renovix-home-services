import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {checkRouteDecisions} from '../lib/seo-planning/opportunity-route-decisions.mjs';
const load = n => JSON.parse(readFileSync(`data/seo-planning/${n}.json`,'utf8'));
const opportunities=load('opportunities'), decisions=load('opportunity-route-decisions'), inventory=load('existing-pages');
test('every planning opportunity has one route decision pointing at local inventory',()=> assert.deepEqual(checkRouteDecisions(opportunities,decisions,inventory),[]));
test('route triage fails closed for omissions, duplicates and missing targets',()=>{
 assert.ok(checkRouteDecisions(opportunities,decisions.slice(1),inventory).some(e=>e.startsWith('missing decision')));
 assert.ok(checkRouteDecisions(opportunities,[...decisions,decisions[0]],inventory).some(e=>e.startsWith('duplicate opportunity')));
 assert.ok(checkRouteDecisions(opportunities,[{...decisions[0],target:'/en/does-not-exist/'},...decisions.slice(1)],inventory).some(e=>e.startsWith('missing local target')));
});
