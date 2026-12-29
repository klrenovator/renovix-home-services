// Lexical triage only: still requires human review and is not a complete
// availability-claim detector. Avoid matching "emergency" inside identifiers.
const TERMS = /\bemergency\b|kecemasan|紧急|应急/i;
export function hasUrgencyTerm(line) {
  if (/^\s*(?:\/\/|\/\*|\*|import\b)/.test(line)) return false;
  return TERMS.test(line);
}
