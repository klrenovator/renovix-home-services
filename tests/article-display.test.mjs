import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { showHeroExcerpt } from "../lib/qa/article-display.mjs";

test("repeated hero excerpt is suppressed even with whitespace or Unicode variation", () => {
  assert.equal(showHeroExcerpt("  Hello   there ", "Hello there"), false);
  assert.equal(showHeroExcerpt("ＡＢＣ", "ABC"), false);
  assert.equal(showHeroExcerpt("检查后再施工。", "检查后再施工。"), false);
});

test("distinct excerpts remain visible and empty excerpts do not", () => {
  assert.equal(showHeroExcerpt("A short preview", "A complete answer"), true);
  assert.equal(showHeroExcerpt("", "An answer"), false);
  assert.equal(showHeroExcerpt("A preview", ""), true);
});

test("article uses the check without removing answer, listing excerpt or social metadata", () => {
  const article = readFileSync("components/blog/ArticlePage.tsx", "utf8");
  const index = readFileSync("components/blog/BlogIndexPage.tsx", "utf8");
  const route = readFileSync("app/[lang]/blog/[slug]/page.tsx", "utf8");
  assert.match(article, /showHeroExcerpt\(text\.excerpt, text\.answer\)/);
  assert.match(article, /\{text\.answer\}/);
  assert.match(index, /\{text\.excerpt\}/);
  assert.match(route, /ogDescription:\s*text\.excerpt/);
});
