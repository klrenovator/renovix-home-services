/** Remove only explicit, narrowly worded negated claims before lexical triage.
 * Any other occurrence of "guaranteed" remains reviewable, including questions
 * and a second positive claim on the same line. This is not semantic review.
 */
const NEGATED = [
  /\bno (?:permanent result|lasting result|result|particular lifespan or permanent result|remaining lifespan|particular result|floor|permanent result or universal lifespan) (?:is|can be) guaranteed\b/gi,
  /\b(?:an exact match|exact colour or texture matching|results) (?:is not|cannot be) guaranteed\b/gi,
  /\bneither outcome can be guaranteed\b/gi,
  /\b(?:are not|is not|not) a guaranteed (?:cure|sequence|project cost|temporary waterproofing solution)\b/gi,
  /\bnot a whole-surface membrane or a guaranteed permanent cure\b/gi,
  /\bnot prices or guaranteed availability\b/gi,
  /\bno flooring is guaranteed scratch-proof or slip-free\b/gi,
  /\bnot guaranteed\b/gi,
  /\bdo not treat an allowance or starting price as a guaranteed final cost\b/gi,
  /\ba completely silent renovation cannot be guaranteed\b/gi,
];
export function stripGuaranteeDisclaimers(text) {
  return NEGATED.reduce((result, pattern) => result.replace(pattern, "[negated outcome]"), text);
}
