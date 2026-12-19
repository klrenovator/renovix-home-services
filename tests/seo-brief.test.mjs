import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { BRIEF_TYPES, renderEditorialBrief } from '../lib/seo-planning/editorial-briefs.mjs';
const record={id:'test-example',title:'Real topic',status:'planned',searchIntent:'informational',source:'brief',existingTarget:'/en/example/',notes:'Review existing coverage'};
test('all sixteen types generate incomplete briefs with language review checklists',()=>{
  assert.equal(Object.keys(BRIEF_TYPES).length,16);
  for (const type of Object.keys(BRIEF_TYPES)) {
    const brief=renderEditorialBrief(record,type);
    assert.match(brief,/NOT APPROVED, NOT A PUBLIC PAGE/);assert.match(brief,/Bahasa Malaysia/);assert.match(brief,/Chinese/);assert.match(brief,/Existing related target/);assert.match(brief,/85\/100/);
  }
});
test('reject missing record, path traversal and unknown type',()=>{
  assert.throws(()=>renderEditorialBrief(null,'service'),/id/);
  assert.throws(()=>renderEditorialBrief({...record,id:'../escape'},'service'),/id/);
  assert.throws(()=>renderEditorialBrief(record,'unknown'),/Unsupported/);
});
test('existing briefs cannot be overwritten by generator',()=>{
  const file='data/seo-planning/briefs/gate-hinge-assessment.md';const before=readFileSync(file,'utf8');
  const result=spawnSync(process.execPath,['scripts/seo-brief.mjs','gate-hinge-assessment','problem'],{encoding:'utf8'});
  assert.equal(result.status,1);assert.match(result.stderr,/no existing content was overwritten/);assert.equal(readFileSync(file,'utf8'),before);
});
test('unknown opportunity cannot create a file',()=>{
  const result=spawnSync(process.execPath,['scripts/seo-brief.mjs','this-does-not-exist','service'],{encoding:'utf8'});
  assert.equal(result.status,1);assert.match(result.stderr,/Unknown opportunity/);
});
