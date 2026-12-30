// Lexical triage only: still requires human review and is not a complete
// availability-claim detector. Avoid matching "emergency" inside identifiers.
const TERMS = /\bemergency\b|kecemasan|紧急|应急/i;
export function hasUrgencyTerm(line) {
  if (/^\s*(?:\/\/|\/\*|\*|import\b)/.test(line)) return false;
  // A negated Chinese adjective (non-emergency) is not an urgency claim;
  // remove only that token and keep scanning any other terms on the line.
  // Fragment identifiers identify markup, not visible availability copy.
  const candidate = line
    .replace(/非紧急|非應急|非应急/g, "")
    .replace(/\b(?:id|aria-labelledby)="[^"]*"/g, "");
  return TERMS.test(candidate);
}
