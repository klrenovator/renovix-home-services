import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const page=readFileSync('data/blog/content/renovation-handover-checklist.ts','utf8');
const registry=readFileSync('data/blog/index.ts','utf8');
test('handover guide registered with all three locales and no authored prices',()=>{
 assert.ok(registry.includes('renovationHandoverChecklist'));
 for(const lang of ['en','ms','zh']) assert.match(page,new RegExp(`^  ${lang}: \\{`,'m'));
 assert.doesNotMatch(page,/\b(?:RM|MYR)\s*\d/i);
});
test('handover guide requires qualified electrical work and warns that concealed work cannot be verified visually',()=>{
 for(const phrase of ['do not open electrical fittings','Jangan buka peralatan elektrik','不要打开电气设备','Visible finishes do not prove','Kemasan yang kelihatan tidak membuktikan','可见饰面不能证明']) assert.ok(page.includes(phrase),phrase);
});
