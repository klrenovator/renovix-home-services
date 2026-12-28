import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const data = JSON.parse(readFileSync('data/seo-planning/editorial-revisions-batch-01.json','utf8'));
const groutHistory = JSON.parse(readFileSync('data/seo-planning/price-history/internal-review-blog-grout-01.json','utf8'));
const groutPrior = Object.values(groutHistory.fields).flatMap(fields => Object.values(fields));
test('editorial revisions retain old wording and exist in the source', () => {
  assert.equal(data.revisions.length,25);
  for (const revision of data.revisions) {
    const source = readFileSync(revision.sourceFile,'utf8');
    const superseded = revision.sourceFile === 'data/blog/content/regrout-silicone-maintenance.ts' && groutPrior.some(value => value.includes(revision.revisedText));
    assert.ok(source.includes(revision.revisedText) || superseded,revision.sourceFile);
    assert.ok(!source.includes(revision.previousText),revision.sourceFile);
  }
});
test('all three locales received balcony and grout review', () => {
  for (const file of ['data/problem-content/waterproofing.ts','data/problem-content/translations/ms/waterproofing.ts','data/problem-content/translations/zh/waterproofing.ts']) assert.ok(data.revisions.some(r => r.sourceFile === file));
  const grout = data.revisions.filter(r => r.sourceFile === 'data/blog/content/regrout-silicone-maintenance.ts');
  assert.equal(grout.length,6);
});
