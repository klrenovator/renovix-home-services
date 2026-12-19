import test from 'node:test';
import assert from 'node:assert/strict';
import { buildOverlapReport } from '../lib/seo-planning/overlap-review.mjs';
import { buildWorkBatches, renderWorkBatches } from '../lib/seo-planning/work-batches.mjs';
const inv = { records: [{paths:{en:'/en/a/'}}, {paths:{en:'/en/b/'}}, {paths:{en:'/en/c/'}}] };
const records = [
  {key:'a:1',title:'A',paths:['/en/a/']},
  {key:'b:2',title:'<script>x</script>',paths:['/en/a/','/en/b/']},
  {key:'c:3',title:'C',paths:['/en/b/']},
  {key:'d:4',title:'D',paths:['/en/c/']},
  {key:'e:5',title:'E',paths:[]},
];
const model = (items = records, size = 20) => buildWorkBatches(items, buildOverlapReport(items, inv, []), size);
test('transitive exact route links create one workload group, not a duplicate decision', () => {
  const m = model();
  assert.deepEqual(m.counts, {candidates:5,components:3,shared:1,single:1,unmapped:1,sharedPaths:2});
  assert.deepEqual(m.sections[0].batches[0][0].items.map(i => i.key), ['a:1','b:2','c:3']);
  assert.deepEqual(m.sections[0].batches[0][0].paths, ['/en/a/','/en/b/']);
});
test('batches are deterministic and never lose unmapped or single-route candidates', () => {
  const m = model(records,1), reversed = model([...records].reverse(),1);
  assert.equal(m.sections.flatMap(s => s.batches.flat()).length, 3);
  assert.deepEqual(m.sections.map(s => s.batches), reversed.sections.map(s => s.batches));
  assert.equal(m.sections[2].batches[0][0].items[0].key,'e:5');
});
test('refuses invalid size, duplicate keys, invalid overlap and malformed inputs', () => {
  const r = buildOverlapReport(records, inv, []);
  for (const size of [0,101,1.5]) assert.throws(() => buildWorkBatches(records,r,size));
  assert.throws(() => buildWorkBatches([...records,records[0]],r));
  assert.throws(() => buildWorkBatches(records,{errors:['bad'],clusters:[]}));
  assert.throws(() => buildWorkBatches(records,{errors:[],clusters:[{path:'/wrong/',candidates:[{key:'a:1'}]}]}));
});
test('rendering escapes candidate-controlled values and states report limitations', () => {
  const html = renderWorkBatches(model());
  assert.ok(html.includes('&lt;script&gt;x&lt;/script&gt;'));
  assert.ok(!html.includes('<script>x</script>'));
  assert.match(html,/not a page count or search-demand estimate/);
  assert.match(html,/No page is approved/);
});
test('handles ten thousand independent candidates without inventing shared groups', () => {
  const large = Array.from({length:10000},(_,i) => ({key:`p:${String(i).padStart(5,'0')}`,title:`Topic ${i}`,paths:[]}));
  const m = buildWorkBatches(large,{errors:[],clusters:[]},100);
  assert.equal(m.counts.unmapped,10000);
  assert.equal(m.sections[2].batches.length,100);
});
test('shows existing declarations and marks changed cluster membership outdated', () => {
  const review = {path:'/en/a/',candidateKeys:['a:1','b:2'],decision:'investigate',reviewer:'Editor',reviewedOn:'2026-12-09',rationale:'Compare'};
  const r = buildOverlapReport(records,inv,[review]);
  assert.match(renderWorkBatches(buildWorkBatches(records,r)),/Declared: investigate/);
  const expanded = [...records,{key:'f:6',title:'F',paths:['/en/a/']}];
  const stale = buildOverlapReport(expanded,inv,[review]);
  assert.match(renderWorkBatches(buildWorkBatches(expanded,stale)),/Review outdated/);
});
