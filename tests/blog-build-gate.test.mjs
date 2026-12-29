import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('normal production build runs blog integrity audit and structural registry guard',()=>{
 const p=JSON.parse(readFileSync('package.json','utf8'));
 assert.match(p.scripts.build,/^node scripts\/audit-blog\.mjs && next build$/);
 const sitemap=readFileSync('app/sitemap.ts','utf8');
 assert.match(sitemap,/articleStructureIssues\(getArticles\(\)\)/);
 assert.match(sitemap,/if \(articleIssues\.length\) throw new Error/);
});
