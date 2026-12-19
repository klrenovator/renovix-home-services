import { SaxesParser } from 'saxes';

const ORIGIN = 'https://renovixhomeservices.my';
const TAGS = { 'en-MY': 'en', 'ms-MY': 'ms', 'zh-MY': 'zh' };
const SITEMAP_NS = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const XHTML_NS = 'http://www.w3.org/1999/xhtml';

/** Parse the local build's XML into locale groups; does not check live indexing. */
export function inventoryFromSitemap(xml) {
  const parser = new SaxesParser({ xmlns: true });
  const entries = [];
  let current, inLoc = false, locText = '', seenRoot = false;
  parser.on('opentag', tag => {
    if (!seenRoot) {
      if (tag.local !== 'urlset' || tag.uri !== SITEMAP_NS) throw new Error('Expected a sitemap urlset');
      seenRoot = true;
    } else if (tag.local === 'url' && tag.uri === SITEMAP_NS) {
      if (current) throw new Error('Nested sitemap url');
      current = { loc: '', alternates: {} };
    } else if (current && tag.local === 'loc' && tag.uri === SITEMAP_NS) {
      if (current.loc || inLoc) throw new Error('Duplicate loc');
      inLoc = true; locText = '';
    } else if (current && tag.local === 'link' && tag.uri === XHTML_NS) {
      const attrs = Object.fromEntries(Object.values(tag.attributes).map(a => [a.local, a.value]));
      const lang = TAGS[attrs.hreflang];
      if (attrs.rel === 'alternate' && lang) {
        if (current.alternates[lang]) throw new Error(`Duplicate alternate ${lang}`);
        current.alternates[lang] = attrs.href;
      }
    }
  });
  parser.on('text', text => { if (inLoc) locText += text; });
  parser.on('closetag', tag => {
    if (tag.local === 'loc' && tag.uri === SITEMAP_NS && inLoc) { current.loc = locText.trim(); inLoc = false; }
    if (tag.local === 'url' && tag.uri === SITEMAP_NS) { entries.push(current); current = undefined; }
  });
  parser.write(xml).close();
  if (!seenRoot || !entries.length) throw new Error('No sitemap entries');
  const urls = new Map();
  for (const entry of entries) {
    if (urls.has(entry.loc)) throw new Error(`Duplicate sitemap URL: ${entry.loc}`);
    let parsed;
    try { parsed = new URL(entry.loc); } catch { throw new Error(`Invalid sitemap URL: ${entry.loc}`); }
    const lang = /^\/(en|ms|zh)\//.exec(parsed.pathname)?.[1];
    if (parsed.origin !== ORIGIN || !lang || parsed.search || parsed.hash || !parsed.pathname.endsWith('/')) throw new Error(`Invalid canonical sitemap path: ${entry.loc}`);
    if (entry.alternates[lang] !== entry.loc) throw new Error(`Missing self alternate: ${entry.loc}`);
    urls.set(entry.loc, { ...entry, lang, path: parsed.pathname });
  }
  const groups = new Map();
  for (const entry of urls.values()) {
    for (const [lang, url] of Object.entries(entry.alternates)) {
      const other = urls.get(url);
      if (!other || other.lang !== lang) throw new Error(`Missing or invalid ${lang} alternate from ${entry.loc}`);
      for (const l of Object.values(TAGS)) if (other.alternates[l] !== entry.alternates[l]) throw new Error(`Non-reciprocal alternates for ${entry.loc}`);
    }
    const key = Object.values(entry.alternates).sort().join('|');
    if (!groups.has(key)) groups.set(key, entry.alternates);
  }
  const records = [...groups.values()].map(alternates => {
    const paths = Object.fromEntries(Object.entries(alternates).map(([lang, url]) => [lang, new URL(url).pathname]));
    const base = paths.en ?? paths.ms ?? paths.zh;
    const parts = base.split('/').filter(Boolean).slice(1);
    let category = 'site';
    if (parts[0] === 'services' && parts.length > 1) category = parts.length > 2 ? 'sub-service' : 'service';
    else if (parts[0] === 'areas' && parts.length > 1) category = parts.length > 2 ? 'location' : 'region';
    else if (parts[0] === 'problems' && parts.length > 1) category = 'problem';
    else if (parts[0] === 'blog' && parts.length > 1) category = 'article';
    else if (parts[0] === 'projects' && parts.length > 1) category = 'project';
    return { category, paths };
  });
  records.sort((a, b) => (a.paths.en ?? a.paths.ms ?? a.paths.zh).localeCompare(b.paths.en ?? b.paths.ms ?? b.paths.zh, 'en'));
  return { source: 'Local Next.js build sitemap; not a live-site or indexing check', urlCount: urls.size, masterGroups: records.length, records };
}

export function checkExistingTargets(opportunities, snapshot) {
  const paths = new Set(snapshot.records.flatMap(record => Object.values(record.paths)));
  return opportunities.filter(record => record.existingTarget && !paths.has(record.existingTarget)).map(record => `${record.id}: existingTarget not present in local sitemap: ${record.existingTarget}`);
}
