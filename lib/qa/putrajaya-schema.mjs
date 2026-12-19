/** Check the built page, not the network. This does not prove geographic coverage. */
export function checkAreaSchema(html, lang, slug) {
  const issues=[];
  const url=`https://renovixhomeservices.my/${lang}/areas/selangor/${slug}/`;
  const canonical=[...html.matchAll(/<link\b(?=[^>]*\brel="canonical")(?=[^>]*\bhref="([^"]+)")[^>]*>/g)].map(m=>m[1]);
  if(canonical.length!==1 || canonical[0]!==url) issues.push(`${slug}/${lang}: wrong canonical`);
  const nodes=[];
  for(const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let json;
    try { json=JSON.parse(match[1]); } catch { issues.push(`${slug}/${lang}: malformed JSON-LD`);continue; }
    nodes.push(...(Array.isArray(json['@graph'])?json['@graph']:[json]));
  }
  const service=nodes.filter(node=>node['@id']===`${url}#service`);
  if(service.length!==1 || !service[0].areaServed) issues.push(`${slug}/${lang}: missing unique area service schema`);
  else if(slug==='putrajaya') {
    const place=service[0].areaServed;
    if(!['Putrajaya','布城'].includes(place.name) || 'containedInPlace' in place) issues.push(`${slug}/${lang}: incorrect administrative containment`);
  } else if(slug==='petaling-jaya') {
    const parent=service[0].areaServed.containedInPlace?.name;
    if(!['Selangor','雪兰莪'].includes(parent)) issues.push(`${slug}/${lang}: expected Selangor containment`);
  }
  return issues;
}
