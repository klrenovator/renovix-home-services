const ORIGIN = 'https://renovixhomeservices.my';
const TAGS = {en:'en-MY', ms:'ms-MY', zh:'zh-MY'};
function attributes(tag) {
 const result={};
 for (const m of tag.matchAll(/\s([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) result[m[1].toLowerCase()]=(m[2]??m[3]).replaceAll('&amp;','&');
 return result;
}
/** Rendered metadata only. No claims about indexing, ranking or search traffic. */
export function checkRenderedMetadata({path, paths, status, html, robotsHeader=''}) {
 const errors=[];
 if(status!==200) return [`HTTP ${status}`];
 const head=html.match(/<head(?:\s[^>]*)?>([\s\S]*?)<\/head>/i)?.[1];
 if(!head) return ['missing head'];
 const links=[...head.matchAll(/<link\b[^>]*>/gi)].map(m=>attributes(m[0]));
 const canonical=links.filter(x=>x.rel?.toLowerCase().split(/\s+/).includes('canonical'));
 if(canonical.length!==1 || canonical[0].href!==ORIGIN+path) errors.push('canonical mismatch');
 const alternate=links.filter(x=>x.rel?.toLowerCase().split(/\s+/).includes('alternate') && x.hreflang);
 for(const [lang,url] of Object.entries(paths)) {
  const matches=alternate.filter(a=>a.hreflang.toLowerCase()===TAGS[lang]?.toLowerCase());
  if(matches.length!==1 || matches[0].href!==ORIGIN+url) errors.push(`alternate ${lang} mismatch`);
 }
 for(const lang of Object.keys(TAGS)) if(!paths[lang] && alternate.some(a=>a.hreflang.toLowerCase()===TAGS[lang].toLowerCase())) errors.push(`unexpected alternate ${lang}`);
 const robots=[...head.matchAll(/<meta\b[^>]*>/gi)].map(m=>attributes(m[0])).filter(x=>['robots','googlebot'].includes(x.name?.toLowerCase())).map(x=>x.content??'').concat(robotsHeader);
 if(robots.some(value=>/\b(?:noindex|none)\b/i.test(value))) errors.push('noindex or none');
 return errors;
}
