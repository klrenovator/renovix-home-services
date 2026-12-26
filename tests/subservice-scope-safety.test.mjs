import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

function subservice(path, slug) {
  const source = readFileSync(path, 'utf8');
  const tree = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true);
  const prop = (node, key) => node.properties.find((item) => item.name?.getText(tree) === key);
  let result;
  function walk(node) {
    if (ts.isObjectLiteralExpression(node) && prop(node, 'slug')?.initializer?.text === slug) result = node;
    ts.forEachChild(node, walk);
  }
  walk(tree);
  assert.ok(result, slug);
  return { prop, result };
}

test('fan copy requires qualified assessment of electrical and mounting safety', () => {
  const { prop, result } = subservice('data/sub-services/content/electrical.ts', 'fan-installation');
  for (const [lang, term] of Object.entries({ en: 'qualified', ms: 'berkelayakan', zh: '合资格' })) {
    const copy = prop(result, lang).initializer;
    assert.ok(prop(copy, 'lead').initializer.text.includes(term), lang);
    const faqs = prop(copy, 'faqs').initializer.elements;
    assert.ok(prop(faqs[2], 'answer').initializer.text.includes(term), lang);
    assert.doesNotMatch(prop(faqs[2], 'answer').initializer.text, /load on a lighting circuit is not the issue|beban pada litar lampu bukan isunya|照明回路的负载不是问题/i);
  }
});

test('concealed leak reinstatement is confirmed in quotation', () => {
  const { prop, result } = subservice('data/sub-services/content/plumbing.ts', 'concealed-leak-repair');
  for (const [lang, text] of Object.entries({ en: 'quotation', ms: 'sebut harga', zh: '报价' })) {
    const copy = prop(result, lang).initializer;
    const answer = prop(prop(copy, 'faqs').initializer.elements[1], 'answer').initializer.text;
    assert.ok(answer.includes(text), lang);
    assert.ok(prop(copy, 'metaDescription').initializer.text.includes('RM550'), lang);
  }
});

test('flat roof waterproofing describes preparation and drainage as quote-specific', () => {
  const { prop, result } = subservice('data/sub-services/content/waterproofing.ts', 'flat-roof-waterproofing');
  for (const [lang, text] of Object.entries({ en: 'quotation', ms: 'sebut harga', zh: '报价' })) {
    const copy = prop(result, lang).initializer;
    assert.ok(prop(copy, 'metaDescription').initializer.text.includes(text), lang);
    assert.ok(prop(prop(copy, 'faqs').initializer.elements[1], 'answer').initializer.text.includes(text), lang);
  }
});

test('socket, lighting and distribution board leads and metadata require assessment and quote', () => {
  for (const slug of ['socket-installation', 'lighting-point', 'db-box']) {
    const { prop, result } = subservice('data/sub-services/content/electrical.ts', slug);
    for (const [lang, assessment, quote] of [
      ['en', 'qualified', 'quotation'], ['ms', 'berkelayakan', 'sebut harga'], ['zh', '合资格', '报价'],
    ]) {
      const copy = prop(result, lang).initializer;
      assert.ok(prop(copy, 'lead').initializer.text.includes(assessment), `${slug} ${lang} assessment`);
      assert.ok(prop(copy, 'metaDescription').initializer.text.includes(quote), `${slug} ${lang} quote`);
    }
  }
});

test('visible pipe repair quote does not promise a fixed one-metre scope', () => {
  const { prop, result } = subservice('data/sub-services/content/plumbing.ts', 'pipe-leak-repair');
  for (const [lang, quote] of [['en', 'quotation'], ['ms', 'sebut harga'], ['zh', '报价']]) {
    const copy = prop(result, lang).initializer;
    const metadata = prop(copy, 'metaDescription').initializer.text;
    assert.ok(metadata.includes(quote), lang);
    assert.ok(metadata.includes('RM280'), lang);
    assert.doesNotMatch(copy.getText(), /one metre|satu meter|最长一米/i);
  }
});

test('water heater electrical assessment and quote are explicit in all languages', () => {
  const { prop, result } = subservice('data/sub-services/content/plumbing.ts', 'water-heater-installation');
  for (const [lang, qualified, quote] of [['en', 'qualified', 'quotation'], ['ms', 'berkelayakan', 'sebut harga'], ['zh', '合资格', '报价']]) {
    const copy = prop(result, lang).initializer;
    assert.ok(prop(copy, 'lead').initializer.text.includes(qualified), lang);
    assert.ok(prop(copy, 'metaDescription').initializer.text.includes(quote), lang);
    assert.ok(prop(prop(copy, 'faqs').initializer.elements[0], 'answer').initializer.text.includes(qualified), lang);
  }
});

test('drain guidance avoids risk-free claims and directs users to confirm shared-drain responsibility', () => {
  const { prop, result } = subservice('data/sub-services/content/plumbing.ts', 'drain-unblock');
  for (const [lang, marker] of [['en', 'risk-free'], ['ms', 'tanpa risiko'], ['zh', '零风险']]) {
    const copy = prop(result, lang).initializer;
    const faqs = prop(copy, 'faqs').initializer.elements;
    assert.ok(prop(faqs[0], 'answer').initializer.text.includes(marker), lang);
    assert.match(prop(copy, 'metaDescription').initializer.text, /RM750/);
    assert.doesNotMatch(prop(faqs[2], 'answer').initializer.text, /neither should anyone charge|tiada siapa patut|不该有人为此向您收费/i);
  }
});

test('selected sub-service metadata matches its catalogue starting price and unit in all three languages', () => {
  const catalogue = readFileSync('data/pricing/pricing.ts', 'utf8');
  const entries = new Map([...catalogue.matchAll(/id:\s*"([^"]+)"[\s\S]*?unit:\s*"([^"]+)"[\s\S]*?startingPrice:\s*([\d.]+)/g)].map(([, id, unit, price]) => [id, { unit, price: Number(price) }]));
  const cases = [
    ['electrical', 'socket-installation'], ['electrical', 'lighting-point'],
    ['electrical', 'fan-installation'], ['electrical', 'db-box'],
    ['plumbing', 'pipe-leak-repair'], ['plumbing', 'concealed-leak-repair'],
    ['plumbing', 'tap-replacement'], ['plumbing', 'toilet-repair'],
    ['plumbing', 'drain-unblock'], ['plumbing', 'water-heater-installation'],
    ['waterproofing', 'flat-roof-waterproofing'], ['waterproofing', 'pu-injection'],
    ['waterproofing', 'bathroom-waterproofing'],
    ['tiling', 'floor-tile-installation'], ['tiling', 'tile-hacking'], ['flooring', 'spc-flooring'],
    ['flooring', 'vinyl-flooring'], ['flooring', 'laminate-flooring'],
    ['flooring', 'floor-hacking'], ['flooring', 'floor-repair'],
    ['general-renovation', 'kitchen-renovation'], ['general-renovation', 'bathroom-renovation'],
    ['general-renovation', 'house-extension'], ['electrical', 'full-house-wiring'],
    ['general-renovation', 'minor-refresh'], ['general-renovation', 'mid-range-renovation'],
    ['painting', 'interior-painting'], ['painting', 'exterior-painting'],
    ['painting', 'full-house-painting'], ['painting', 'wall-repair-painting'],
    ['ceiling-partition', 'flat-plaster-ceiling'], ['ceiling-partition', 'l-box-ceiling'],
    ['ceiling-partition', 'drywall-partition'], ['ceiling-partition', 'ceiling-repair'],
    ['welding', 'window-grille'], ['welding', 'main-gate'],
    ['welding', 'railing-fencing'], ['welding', 'awning-structure'],
    ['handyman', 'hourly-service'], ['handyman', 'door-repair'],
    ['handyman', 'mounting-installation'], ['handyman', 'grout-silicone'], ['handyman', 'minor-repairs'],
  ];
  const unitMarkers = {
    per_job: { en: /per job/i, ms: /setiap kerja/i, zh: /每项/ },
    per_unit: { en: /per unit/i, ms: /setiap unit/i, zh: /每[个台件]/ },
    per_point: { en: /per point/i, ms: /setiap titik/i, zh: /每点/ },
    per_sqft: { en: /per sqft/i, ms: /setiap kaki persegi/i, zh: /每平方英尺/ },
    per_injection: { en: /per injection point/i, ms: /setiap titik suntikan/i, zh: /每个注浆点/ },
    per_hour: { en: /per hour/i, ms: /setiap jam/i, zh: /每小时/ },
    per_pfr: { en: /per foot run/i, ms: /setiap kaki larian/i, zh: /每延尺/ },
    per_bathroom: { en: /per bathroom/i, ms: /setiap bilik air/i, zh: /每间/ },
  };
  for (const [file, slug] of cases) {
    const { prop, result } = subservice(`data/sub-services/content/${file}.ts`, slug);
    const id = prop(result, 'pricingId').initializer.text;
    const row = entries.get(id);
    assert.ok(row, `${slug} has a linked catalogue price`);
    for (const lang of ['en', 'ms', 'zh']) {
      const metadata = prop(prop(result, lang).initializer, 'metaDescription').initializer.text;
      const amount = metadata.match(/RM\s*([\d,]+(?:\.\d+)?)/i);
      assert.ok(amount, `${slug} ${lang} price`);
      assert.equal(Number(amount[1].replaceAll(',', '')), row.price, `${slug} ${lang} amount`);
      assert.match(metadata, unitMarkers[row.unit][lang], `${slug} ${lang} ${row.unit}`);
    }
  }
});


test('PU injection does not promise no hacking or a guaranteed result', () => {
  const { prop, result } = subservice('data/sub-services/content/waterproofing.ts', 'pu-injection');
  for (const lang of ['en', 'ms', 'zh']) {
    const copy = prop(result, lang).initializer;
    const metadata = prop(copy, 'metaDescription').initializer.text;
    assert.doesNotMatch(metadata, /without hacking|tanpa memecah|不需打掉/);
    const faq = prop(copy, 'faqs').initializer.elements;
    assert.doesNotMatch(prop(faq[1], 'answer').initializer.text, /^No,|^Tidak,|^不用/);
    assert.match(metadata, /RM250/);
  }
});

test('tile removal does not guarantee no substrate damage or included disposal', () => {
  const { prop, result } = subservice('data/sub-services/content/tiling.ts', 'tile-hacking');
  for (const lang of ['en', 'ms', 'zh']) {
    const copy = prop(result, lang).initializer;
    const faq = prop(copy, 'faqs').initializer.elements;
    assert.doesNotMatch(prop(faq[3], 'answer').initializer.text, /^Done properly, no|^Jika dibuat dengan betul, tidak|^做法得当就不会/);
    assert.match(prop(copy, 'metaDescription').initializer.text, /RM5/);
  }
});


test('floor repair does not dismiss structural concerns without assessment', () => {
  const { prop, result } = subservice('data/sub-services/content/flooring.ts', 'floor-repair');
  for (const [lang, marker] of [['en', 'structural'], ['ms', 'struktur'], ['zh', '结构']]) {
    const copy = prop(result, lang).initializer;
    const answer = prop(prop(copy, 'faqs').initializer.elements[3], 'answer').initializer.text;
    assert.ok(answer.includes(marker), lang);
    assert.doesNotMatch(answer, /not usually structural|biasanya bukan struktur|通常不是结构/i);
  }
});


test('rewiring safety and structural approvals are explicit in every language', () => {
  for (const [file, slug, checks] of [
    ['electrical', 'full-house-wiring', { en: 'immediate', ms: 'serta-merta', zh: '即时' }],
    ['general-renovation', 'house-extension', { en: 'approvals', ms: 'kelulusan', zh: '批准' }],
  ]) {
    const { prop, result } = subservice(`data/sub-services/content/${file}.ts`, slug);
    for (const [lang, term] of Object.entries(checks)) {
      const copy = prop(result, lang).initializer;
      assert.ok(prop(copy, 'lead').initializer.text.includes(term), `${slug} ${lang}`);
    }
  }
});


test('painting pages do not present paint as a solution to mould or water ingress', () => {
  for (const [slug, index, term] of [['interior-painting', 3, { en: 'mould', ms: 'kulat', zh: '霉菌' }], ['exterior-painting', 2, { en: 'water', ms: 'air', zh: '水' }]]) {
    const { prop, result } = subservice('data/sub-services/content/painting.ts', slug);
    for (const [lang, keyword] of Object.entries(term)) {
      const copy = prop(result, lang).initializer;
      const faq = prop(copy, 'faqs').initializer.elements[index];
      assert.ok(prop(faq, 'answer').initializer.text.includes(keyword), `${slug} ${lang}`);
    }
  }
});


test('unstable ceiling guidance keeps people away and directs professional assessment', () => {
  const { prop, result } = subservice('data/sub-services/content/ceiling-partition.ts', 'ceiling-repair');
  for (const [lang, terms] of Object.entries({ en: ['away', 'professional', 'do not'], ms: ['Jauhkan', 'profesional', 'jangan'], zh: ['远离', '专业', '不要'] })) {
    const faq = prop(prop(result, lang).initializer, 'faqs').initializer.elements[1];
    const answer = prop(faq, 'answer').initializer.text;
    for (const term of terms) assert.ok(answer.includes(term), `${lang}: ${term}`);
  }
});


test('metalwork safety guidance requires professional assessment and safe escape', () => {
  for (const [slug, markers] of [
    ['railing-fencing', { en: 'qualified professional', ms: 'profesional berkelayakan', zh: '合资格专业人员' }],
    ['awning-structure', { en: 'qualified professional', ms: 'profesional berkelayakan', zh: '合资格专业人员' }],
    ['window-grille', { en: 'emergency escape', ms: 'keluar kecemasan', zh: '紧急逃生' }],
  ]) {
    const { prop, result } = subservice('data/sub-services/content/welding.ts', slug);
    for (const [lang, marker] of Object.entries(markers)) {
      const lead = prop(prop(result, lang).initializer, 'lead').initializer.text;
      assert.ok(lead.includes(marker), `${slug} ${lang}`);
    }
  }
});


test('hourly handyman FAQs use catalogue price and confirm minimum charges', () => {
  const { prop, result } = subservice('data/sub-services/content/handyman.ts', 'hourly-service');
  for (const [lang, marker] of Object.entries({ en: 'minimum', ms: 'minimum', zh: '最低' })) {
    const copy = prop(result, lang).initializer;
    const faq = prop(prop(copy, 'faqs').initializer.elements[0], 'answer').initializer.text;
    assert.match(faq, /RM80/);
    assert.ok(faq.toLowerCase().includes(marker.toLowerCase()), lang);
    assert.doesNotMatch(copy.getText(), /RM\s*60\b/);
  }
});

test('mounting guidance requires assessing wall support and does not guarantee plasterboard suitability', () => {
  const { prop, result } = subservice('data/sub-services/content/handyman.ts', 'mounting-installation');
  for (const [lang, marker] of Object.entries({ en: 'Not every', ms: 'Tidak semua', zh: '并非所有' })) {
    const faq = prop(prop(prop(result, lang).initializer, 'faqs').initializer.elements[0], 'answer').initializer.text;
    assert.ok(faq.includes(marker), lang);
  }
});


test('PU process does not promise complete resin penetration or leak elimination', () => {
  const { prop, result } = subservice('data/sub-services/content/waterproofing.ts', 'pu-injection');
  for (const [lang, unit] of Object.entries({ en: 'per injection point', ms: 'setiap titik suntikan', zh: '每个注浆点' })) {
    const copy = prop(result, lang).initializer;
    const factors = prop(copy, 'costFactors').initializer.getText();
    assert.ok(factors.includes(unit), lang);
    const process = prop(copy, 'process').initializer.getText();
    assert.doesNotMatch(process, /confirm the leak has stopped|mengesahkan kebocoran berhenti|确认渗漏已止/);
  }
});

test('bathroom waterproofing duration depends on site and system rather than a fixed timeline', () => {
  const { prop, result } = subservice('data/sub-services/content/waterproofing.ts', 'bathroom-waterproofing');
  for (const lang of ['en', 'ms', 'zh']) {
    const copy = prop(result, lang).initializer;
    const answer = prop(prop(copy, 'faqs').initializer.elements[2], 'answer').initializer.text;
    assert.doesNotMatch(answer, /5[–-]8/);
  }
});


test('fan scope and process require assessment without promising a wobble-free result', () => {
  const { prop, result } = subservice('data/sub-services/content/electrical.ts', 'fan-installation');
  for (const [lang, term] of Object.entries({ en: 'qualified', ms: 'berkelayakan', zh: '合资格' })) {
    const copy = prop(result, lang).initializer;
    const process = prop(copy, 'process').initializer.getText();
    const scope = prop(copy, 'includes').initializer.getText();
    assert.ok(process.includes(term), lang);
    assert.doesNotMatch(scope, /without wobble|tanpa goyang|不摇晃/i, lang);
  }
});

test('socket cost factors do not promise bundled points are cheaper', () => {
  const { prop, result } = subservice('data/sub-services/content/electrical.ts', 'socket-installation');
  for (const lang of ['en', 'ms', 'zh']) {
    const factors = prop(prop(result, lang).initializer, 'costFactors').initializer.getText();
    assert.doesNotMatch(factors, /more economical per point|lebih jimat per titik|每个点更便宜/i, lang);
  }
});

test('rewiring and heater process requires qualified personnel across languages', () => {
  for (const [file, slug] of [['electrical', 'full-house-wiring'], ['plumbing', 'water-heater-installation']]) {
    const { prop, result } = subservice(`data/sub-services/content/${file}.ts`, slug);
    for (const [lang, term] of Object.entries({ en: 'qualified', ms: 'berkelayakan', zh: '合资格' })) {
      const copy = prop(result, lang).initializer;
      assert.ok(prop(copy, 'process').initializer.getText().includes(term), `${slug} ${lang}`);
      assert.ok(prop(copy, 'includes').initializer.elements.length > 0, `${slug} ${lang}`);
    }
  }
});

test('lighting and board process requires qualified assessment and scope confirmation', () => {
  for (const slug of ['lighting-point', 'db-box']) {
    const { prop, result } = subservice('data/sub-services/content/electrical.ts', slug);
    for (const [lang, terms] of Object.entries({ en: ['qualified', 'quotation'], ms: ['berkelayakan', 'sebut harga'], zh: ['合资格', '报价'] })) {
      const copy = prop(result, lang).initializer;
      const process = prop(copy, 'process').initializer.getText();
      for (const term of terms) assert.ok(process.includes(term), `${slug} ${lang}: ${term}`);
    }
  }
});
