import test from 'node:test';
import assert from 'node:assert/strict';
import {auditEnglishDraft} from '../lib/seo-planning/draft-audit.mjs';
const paths=new Set(['/en/quote/']);
test('draft notices and known routes pass',()=>{const result=auditEnglishDraft('# Draft\nNot approved for publication.\n`/en/quote/`',paths);assert.deepEqual(result.issues,[]);});
test('unknown routes, missing notice and hardcoded prices fail',()=>{const result=auditEnglishDraft('# Draft\n`/en/missing/`\nRM 123',paths);assert.match(result.issues.join('\n'),/Missing unpublished/);assert.match(result.issues.join('\n'),/Unknown existing URL/);assert.match(result.issues.join('\n'),/Price figures/);});
test('missing heading and no existing link fail',()=>{const result=auditEnglishDraft('Not approved for publication.',paths);assert.match(result.issues.join('\n'),/Missing H1/);assert.match(result.issues.join('\n'),/No related/);});
