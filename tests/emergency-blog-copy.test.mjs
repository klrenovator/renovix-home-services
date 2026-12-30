import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('emergency plumbing guide uses the centralized localized hours and fee text', () => {
  const source = readFileSync('data/blog/content/coordinating-emergency-plumbing-visit.ts','utf8');
  for (const lang of ['en','ms','zh']) {
    assert.ok(source.includes(`getEmergencyServiceCopy("${lang}").availability`));
    assert.ok(source.includes(`getEmergencyServiceCopy("${lang}").fees`));
  }
  assert.doesNotMatch(source, /24\/7|RM\s*150/i);
});
