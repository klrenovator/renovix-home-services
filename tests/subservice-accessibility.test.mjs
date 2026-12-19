import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSubserviceLinks } from '../lib/qa/subservice-accessibility.mjs';
test('requires localized action and specific target',()=>{
  const a=checkSubserviceLinks('<a href="/" aria-label="View details: Tile Repair">View details<svg></svg></a>','en');
  assert.equal(a.count,1);assert.deepEqual(a.failures,[]);
  for(const html of ['<a href="/">View details</a>','<a aria-label="View details: " href="/">View details</a>','<a aria-label="View details: Tile" href="/">Lihat butiran</a>']) assert.equal(checkSubserviceLinks(html,html.includes('Lihat')?'ms':'en').failures.length,1);
});
test('supports localized labels and encoded names',()=>{
  const a=checkSubserviceLinks('<a aria-label="查看详情: 瓷砖 &amp; 地板">查看详情</a>','zh');
  assert.equal(a.count,1);assert.deepEqual(a.failures,[]);
  assert.throws(()=>checkSubserviceLinks('','ta'),/Unsupported/);
});
