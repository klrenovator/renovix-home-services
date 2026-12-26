import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const catalogue = readFileSync('data/pricing/pricing.ts', 'utf8');
const entries = new Map([...catalogue.matchAll(/id:\s*"([^"]+)"[\s\S]*?unit:\s*"([^"]+)"[\s\S]*?startingPrice:\s*([\d.]+)/g)].map(([, id, unit, price]) => [id, { unit, price: Number(price) }]));
const services = ['electrical', 'plumbing', 'tiling', 'ceiling-partition', 'flooring', 'painting', 'welding-metal-works', 'waterproofing', 'handyman', 'general-renovation'];

test('inline price references resolve to catalogue entries across service languages', () => {
  for (const service of services) for (const lang of ['en', 'ms', 'zh']) {
    const path = lang === 'en' ? `data/service-content/${service}.ts` : `data/service-content/translations/${lang}/${service}.ts`;
    const source = readFileSync(path, 'utf8');
    const ids = [...source.matchAll(/startingPrice\(["']([^"']+)["']\)/g)].map((match) => match[1]);
    assert.ok(ids.length, `${path} should use catalogue references`);
    for (const id of ids) assert.ok(entries.has(id), `${path}: unknown price ${id}`);
    const tree = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true);
    assert.equal(tree.parseDiagnostics.length, 0, `${path} must parse`);
  }
});

test('quotation-sensitive inline units and values match owner catalogue', () => {
  for (const [id, unit, price] of [
    ['waterproofing-pu-injection', 'per_injection', 250],
    ['waterproofing-bathroom-hack', 'per_bathroom', 2200],
    ['ceiling-lbox', 'per_pfr', 17],
    ['flooring-spc', 'per_sqft', 8],
    ['handyman-mounting', 'per_unit', 380],
    ['painting-touchup-repair', 'per_job', 350],
  ]) assert.deepEqual(entries.get(id), { unit, price }, id);
  for (const lang of ['en', 'ms', 'zh']) {
    const path = lang === 'en' ? 'data/service-content/waterproofing.ts' : `data/service-content/translations/${lang}/waterproofing.ts`;
    const text = readFileSync(path, 'utf8');
    const phrase = lang === 'en' ? 'per injection point' : lang === 'ms' ? 'setiap titik suntikan' : '每个注浆点';
    assert.ok(text.includes(phrase), `${path} must state the injection-point unit`);
  }
});
