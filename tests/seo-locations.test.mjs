import test from 'node:test';
import assert from 'node:assert/strict';
import { validateLocations, summarizeLocations } from '../lib/seo-planning/location-planning.mjs';
const sitemap={records:[{category:'location',paths:{en:'/en/areas/kuala-lumpur/example/'}}]};
function sample(){return {source:'user brief',locations:[{id:'kuala-lumpur:example',name:'Example',planningGroup:'kuala-lumpur',relatedExisting:['/en/areas/kuala-lumpur/example/'],mappingStatus:'review_required',coverageStatus:'unverified',notes:[]}]};}
test('mapped route does not confirm business coverage',()=>{const d=sample();assert.deepEqual(validateLocations(d,sitemap),[]);assert.equal(summarizeLocations(d).coverageConfirmed,0);});
test('confirmed coverage requires evidence, reviewer and real date',()=>{const d=sample(),l=d.locations[0];l.coverageStatus='confirmed';assert.match(validateLocations(d,sitemap).join(),/coverage decision/);l.coverageEvidence={source:'owner confirmation',reviewer:'editor',reviewedOn:'2026-02-30'};assert.match(validateLocations(d,sitemap).join(),/coverage decision/);l.coverageEvidence.reviewedOn='2026-12-09';assert.deepEqual(validateLocations(d,sitemap),[]);});
test('unknown routes and duplicate entries fail',()=>{const d=sample();d.locations[0].relatedExisting=['/en/areas/missing/'];d.locations.push({...d.locations[0]});let errors=validateLocations(d,sitemap).join('\n');assert.match(errors,/unknown area route/);assert.match(errors,/Duplicate or missing location/);});
test('not mapped cannot conceal a related URL',()=>{const d=sample();d.locations[0].mappingStatus='not_mapped';assert.match(validateLocations(d,sitemap).join(),/not_mapped has routes/);});
