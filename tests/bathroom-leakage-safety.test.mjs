import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const english = readFileSync('data/problem-content/waterproofing.ts','utf8').split('slug: "bathroom-leakage"')[1].split('slug: "balcony-leakage"')[0];
const ms = readFileSync('data/problem-content/translations/ms/waterproofing.ts','utf8').split('"bathroom-leakage": {')[1].split('"balcony-leakage": {')[0];
const zh = readFileSync('data/problem-content/translations/zh/waterproofing.ts','utf8').split('"bathroom-leakage": {')[1].split('"balcony-leakage": {')[0];
test('bathroom leakage copy avoids assuming a source or guaranteed result', () => {
  assert.match(english,/Visible signs alone do not establish the source/);
  assert.match(english,/not a substitute for an appropriate waterproofing system/);
  assert.doesNotMatch(english,/stops the damage|so the surface is watertight/);
  assert.match(ms,/Tanda yang kelihatan sahaja tidak memastikan puncanya/);
  assert.match(zh,/单凭可见迹象无法确定来源/);
  assert.doesNotMatch(ms,/menghentikan kerosakan/);
  assert.doesNotMatch(zh,/止住损坏/);
});
