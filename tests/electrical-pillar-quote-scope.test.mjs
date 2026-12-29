import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('electrical pillar routing and included work do not promise a fixed cost uplift or an assumed package', () => {
  const pages = [
    ['data/service-content/electrical.ts','What does electrical installation include?','The scope depends on the assessed job.'],
    ['data/service-content/translations/ms/electrical.ts','Apa yang termasuk dalam pemasangan elektrik?','Skop bergantung pada kerja yang dinilai.'],
    ['data/service-content/translations/zh/electrical.ts','电力安装包含哪些内容？','范围取决于评估后的工作。'],
  ];
  for (const [file,question,expected] of pages) {
    const source=readFileSync(file,'utf8');
    assert.doesNotMatch(source,/30\s*[–-]\s*50\s*%/,file);
    const offset=source.indexOf(question); assert.notEqual(offset,-1,file);
    assert.ok(source.slice(offset,offset+600).includes(expected),file);
  }
});
