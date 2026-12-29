import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const en=readFileSync('data/problem-content/welding.ts','utf8').split('slug: "rusted-gate-repair"')[1].split('slug: "railing-repair"')[0];
const ms=readFileSync('data/problem-content/translations/ms/welding.ts','utf8').split('"rusted-gate-repair": {')[1].split('"railing-repair": {')[0];
const zh=readFileSync('data/problem-content/translations/zh/welding.ts','utf8').split('"rusted-gate-repair": {')[1].split('"railing-repair": {')[0];
test('rusted gate content prioritises safe assessment and avoids guarantees',()=>{
 for(const [s,phrases] of [[en,['do not force it or test its strength','Paint cannot restore metal lost to corrosion','no remaining lifespan is guaranteed']],[ms,['jangan paksa atau uji kekuatannya','Cat tidak dapat memulihkan logam','baki jangka hayat tidak dijamin']],[zh,['不要强行推动或测试其强度','油漆无法恢复因腐蚀而损失的金属','不保证剩余使用寿命']]]) for(const phrase of phrases) assert.ok(s.includes(phrase),phrase);
 for(const phrase of ['so the same spot does not rust through again next year','metal flexes when you press it','gate keeps its full life']) assert.ok(!en.includes(phrase),phrase);
});
