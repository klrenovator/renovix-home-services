import test from 'node:test';
import assert from 'node:assert/strict';
import { checkCardLinks } from '../lib/qa/card-link-accessibility.mjs';
test('accepts target-specific labels in all supported languages', () => {
  for (const [lang, action] of [['en', 'View project'], ['ms', 'Lihat projek'], ['zh', '查看项目']]) {
    const result = checkCardLinks(`<a href="/" aria-label="${action}: Example &amp; Co">${action}<svg></svg></a>`, lang, 'project');
    assert.equal(result.count, 1); assert.deepEqual(result.failures, []);
  }
});
test('rejects missing, generic and empty labels', () => {
  for (const label of ['', ' aria-label="View pricing details"', ' aria-label="View pricing details: "']) {
    const result = checkCardLinks(`<a href="/"${label}>View pricing details</a>`, 'en', 'pricing');
    assert.equal(result.failures.length, 1);
  }
});
test('does not confuse a whole card containing its own title with a standalone action', () => {
  assert.equal(checkCardLinks('<a href="/"><h3>Painting</h3><span>View Service</span></a>', 'en', 'service').count, 0);
});
