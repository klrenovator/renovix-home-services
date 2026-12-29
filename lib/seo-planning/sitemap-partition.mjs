/**
 * Offline sitemap migration rehearsal from an already validated inventory.
 * Does not emit public sitemap XML or change routes. Each canonical path belongs
 * to exactly one language/category bucket; each row keeps its complete locale
 * paths for a future reciprocal hreflang serializer.
 */
const LANGS=['en','ms','zh'];
const CATEGORIES=new Set(['site','service','sub-service','article','problem','region','location','project']);
export function partitionInventory(inventory) {
 if(!Array.isArray(inventory?.records)) throw new Error('Invalid inventory');
 const buckets=new Map(), seen=new Set();
 for(const record of inventory.records) {
  if(!CATEGORIES.has(record.category) || !record.paths || typeof record.paths!=='object') throw new Error('Invalid category or paths');
  const entries=Object.entries(record.paths);
  if(!entries.length) throw new Error('Empty language set');
  for(const [lang,path] of entries) {
   if(!LANGS.includes(lang) || typeof path!=='string' || !path.startsWith(`/${lang}/`) || !path.endsWith('/') || /[?#]/.test(path)) throw new Error(`Invalid canonical path: ${path}`);
   if(seen.has(path)) throw new Error(`Duplicate canonical path: ${path}`);
   seen.add(path);
   const id=`${record.category}-${lang}`;
   if(!buckets.has(id)) buckets.set(id,[]);
   buckets.get(id).push({path,alternates:{...record.paths}});
  }
 }
 if(Number.isInteger(inventory.urlCount) && inventory.urlCount!==seen.size) throw new Error('Inventory URL count mismatch');
 if(Number.isInteger(inventory.masterGroups) && inventory.masterGroups!==inventory.records.length) throw new Error('Inventory group count mismatch');
 return [...buckets.entries()].sort(([a],[b])=>a.localeCompare(b,'en')).map(([id,rows])=>({id,rows:rows.sort((a,b)=>a.path.localeCompare(b.path,'en'))}));
}
