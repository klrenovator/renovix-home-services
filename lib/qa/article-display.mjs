/** Avoid repeating the same introductory sentence twice on an article page.
 * Excerpts remain available to the index, cards and social metadata.
 * This is a display check, not an editorial or semantic-quality assessment.
 */
export function showHeroExcerpt(excerpt, answer) {
  const normalize = (text) => (typeof text === "string" ? text.normalize("NFKC").replace(/\s+/gu, " ").trim() : "");
  const intro = normalize(excerpt);
  return Boolean(intro) && intro !== normalize(answer);
}
