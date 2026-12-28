// Textual leads only: this does not establish factual accuracy or detect every
// translation, paraphrase, implication, or contradictory availability claim.
const phrases = ['24/7', '24 hours', '24-hour', 'open 24', 'around the clock', 'overnight service'];
export function findForbiddenHoursClaims(source) {
  const lower = source.toLowerCase();
  const found = phrases.filter(phrase => lower.includes(phrase));
  // Permit only the exact standalone safety instruction used by the site.
  // The remainder is still scanned, so a second business-service claim in
  // the same file is not hidden. Other wording is conservatively flagged.
  const remaining = lower.replace(/\bcontact (?:the appropriate )?emergency services(?=\s*(?:[.,;!?"']|$|if\b))/g, '');
  if (/\bemergency service\b/.test(remaining) || /\bemergency services\b/.test(remaining)) found.push('emergency service');
  return found;
}
