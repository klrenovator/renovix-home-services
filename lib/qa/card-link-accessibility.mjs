// Limited rendered-HTML regression check for standalone card links. Not a full accessibility audit.
const labels = {
  en: { project: 'View project', pricing: 'View pricing details', service: 'View Service' },
  ms: { project: 'Lihat projek', pricing: 'Lihat butiran harga', service: 'Lihat Perkhidmatan' },
  zh: { project: ['查看工程', '查看项目'], pricing: '查看价格详情', service: '查看服务' },
};
const decode = value => value.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
export function checkCardLinks(html, lang, kind) {
  const action = labels[lang]?.[kind];
  if (!action) throw new Error('Unsupported language or link kind');
  const actions = Array.isArray(action) ? action : [action];
  let count = 0;
  const failures = [];
  for (const match of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    const visible = decode(match[2].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
    const normalized = visible.replace(/\s*:\s*/, ': ');
    const selected = actions.find(item => normalized === item || normalized.startsWith(`${item}:`));
    if (!selected) continue;
    count++;
    const label = match[1].match(/\baria-label="([^"]*)"/)?.[1];
    const accessible = label === undefined ? normalized : decode(label);
    if (!accessible.startsWith(`${selected}: `) || !accessible.slice(selected.length + 2).trim()) failures.push(`Missing target-specific label for ${selected}`);
  }
  return { count, failures };
}
