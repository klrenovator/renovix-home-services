/** Draft checks catch mechanical mistakes only; expert content and translation review remain required. */
export function auditEnglishDraft(text, knownPaths) {
  const issues=[];
  if (!/^#\s+\S/m.test(text)) issues.push('Missing H1 heading');
  if (!/not approved for publication/i.test(text)) issues.push('Missing unpublished editorial notice');
  const links=[...text.matchAll(/`(\/en\/[^`\s]+)`/g)].map(m=>m[1]);
  if (!links.length) issues.push('No related existing URLs recorded');
  for (const path of new Set(links)) if (!knownPaths.has(path)) issues.push(`Unknown existing URL: ${path}`);
  // A draft may discuss price factors, but cannot type prices directly into copy.
  if (/\b(?:RM|MYR)\s*\d/i.test(text)) issues.push('Price figures must not be hardcoded in draft text');
  return {issues, relatedLinks:[...new Set(links)]};
}
