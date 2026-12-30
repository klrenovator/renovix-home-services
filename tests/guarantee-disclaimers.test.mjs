import test from "node:test";
import assert from "node:assert/strict";
import { stripGuaranteeDisclaimers } from "../lib/qa/guarantee-disclaimers.mjs";

const flagged = (text) => /guaranteed/i.test(stripGuaranteeDisclaimers(text));

test("only narrow unambiguous negative phrases are stripped", () => {
  for (const text of ["no permanent result is guaranteed", "an exact match is not guaranteed", "results cannot be guaranteed", "not a guaranteed cure", "no flooring is guaranteed scratch-proof or slip-free"]) {
    assert.equal(flagged(text), false, text);
  }
});

test("positive, ambiguous, and additional claims remain visible", () => {
  for (const text of ["an exact match can be guaranteed", "results are guaranteed", "no permanent result is guaranteed; your repair is guaranteed", "Is a result guaranteed?", "not a guaranteed cure but guaranteed for life", "the repair is guaranteed", "no permanent result is guaranteed, and no exact match is guaranteed, but 24/7 availability is guaranteed", "not a guaranteed cure; the waterproofing is guaranteed for 10 years"]) {
    assert.equal(flagged(text), true, text);
  }
});

test("other authority claim patterns are not hidden by a guarantee disclaimer on the same line", () => {
  for (const text of ["no permanent result is guaranteed; we are 24/7", "not a guaranteed cure — same-day service", "no result is guaranteed; certified contractor"]) {
    const candidate = stripGuaranteeDisclaimers(text);
    assert.equal(/\bguaranteed\b/i.test(candidate), false, text);
    assert.equal(/24\/7|same-day|certified contractor/i.test(candidate), true, text);
  }
});
