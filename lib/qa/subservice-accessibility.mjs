/** Checks localized details links for an action and target-specific accessible name. */
const labels = { en: 'View details', ms: 'Lihat butiran', zh: '查看详情' };
const decode = value => value.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n,16))).replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
export function checkSubserviceLinks(html, lang) {
  if (!(lang in labels)) throw new Error(`Unsupported language: ${lang}`);
  const failures=[], action=labels[lang]; let count=0;
  for (const match of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    const content=decode(match[2].replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim());
    const normalizedContent = content.replace(/\s*:\s*/, ': ');
    if (normalizedContent !== action && !normalizedContent.startsWith(`${action}:`)) continue;
    count++;
    const label=match[1].match(/\baria-label="([^"]*)"/)?.[1];
    const accessible=label === undefined ? normalizedContent : decode(label);
    if (!accessible.startsWith(`${action}: `) || !accessible.slice(action.length+2).trim()) failures.push(`Missing target-specific accessible label for ${action}`);
  }
  return {count, failures};
}
