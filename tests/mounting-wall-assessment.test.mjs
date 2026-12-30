import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const en = readFileSync(new URL("../data/problem-content/handyman.ts", import.meta.url), "utf8");
const ms = readFileSync(new URL("../data/problem-content/translations/ms/handyman.ts", import.meta.url), "utf8");
const zh = readFileSync(new URL("../data/problem-content/translations/zh/handyman.ts", import.meta.url), "utf8");

test("mounting FAQs do not promise every plasterboard wall is suitable", () => {
  for (const text of [en, ms, zh]) {
    assert.doesNotMatch(text, /Yes, but it needs the right fixing to hold the weight|Boleh, tetapi ia memerlukan pengikat khas|可以，但需要专用固定件/);
  }
  assert.match(en, /concealed services, mounting system and curtain load/);
  assert.match(en, /concealed services, shelf design and intended load/);
  assert.match(en, /electrical work must be handled by appropriately qualified personnel/);
  assert.equal((ms.match(/pemasangan tidak semestinya sesuai/g) || []).length, 3);
  assert.equal((zh.match(/并非所有情况都适合安装/g) || []).length, 3);
});
