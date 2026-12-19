import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dashboardModel, renderDashboard } from '../lib/seo-planning/dashboard.mjs';
const read = name => JSON.parse(readFileSync(`data/seo-planning/${name}.json`,'utf8'));
function fixture() { return {opportunities:read('opportunities'),existing:read('existing-pages'),taxonomy:read('service-taxonomy'),problems:read('problem-library'),locations:read('location-opportunities'),costs:read('cost-comparison-topics'),properties:read('property-topics'),researchEvidence:read('research-evidence')}; }
test('dashboard counts topic datasets separately from page records and language URLs', () => {
  const data=fixture(), model=dashboardModel(data);
  assert.equal(model.planning.masters,data.opportunities.length);
  assert.equal(model.existingGroups,data.existing.records.length);
  assert.equal(model.existingUrls,data.existing.urlCount);
  assert.equal(model.datasets.serviceTopics,220);
  assert.equal(model.datasets.problemTopics,51);
  assert.equal(model.datasets.propertyTopics,data.properties.topics.length);
  assert.equal(model.datasets.researchEvidenceDeclarations,data.researchEvidence.length);
  assert.equal(model.opportunities.filter(row=>row.status==='draft').length,data.opportunities.filter(row=>row.status==='draft').length);
});
test('unapproved drafts show review needs, never claim publication', () => {
  const model=dashboardModel(fixture()), draft=model.opportunities.find(row=>row.status==='draft');
  assert.ok(draft.readiness.errors.length>0);assert.equal(draft.locales.en,'Draft; review pending');assert.equal(draft.locales.ms,'Not drafted');
  assert.match(renderDashboard(model),/Not live production or Search Console data/);
});
test('untrusted titles and target strings are HTML escaped', () => {
  const data=fixture(); data.opportunities[0].title='<script>alert(1)</script>';
  const html=renderDashboard(dashboardModel(data));
  assert.match(html,/&lt;script&gt;alert\(1\)&lt;\/script&gt;/);assert.doesNotMatch(html,/<script>/);
});
test('duplicate proposed locale paths block dashboard generation', () => {
  const data=fixture();
  data.opportunities[0].locales.en = { ...data.opportunities[0].locales.en, path:'/en/proposed/' };
  data.opportunities[1].locales.en = { ...data.opportunities[1].locales.en, path:'/en/proposed/' };
  assert.throws(()=>dashboardModel(data), /already claimed/);
});
test('invalid dataset or unresolved existing link blocks report generation', () => {
  const data=fixture();data.opportunities[0].existingTarget='/en/no-such-page/';
  assert.throws(()=>dashboardModel(data),/existingTarget not present/);
});
