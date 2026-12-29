import {SaxesParser} from 'saxes';
const NS='http://www.sitemaps.org/schemas/sitemap/0.9', XHTML='http://www.w3.org/1999/xhtml';
/** Strict parser for local migration verification; no assertion of indexing. */
export function parseSitemap(xml, rootName) {
 const parser=new SaxesParser({xmlns:true});
 let root=false,current=null,field=null,text=''; const results=[];
 parser.on('opentag',tag=>{
  if(!root){if(tag.uri!==NS||tag.local!==rootName)throw Error(`Expected ${rootName}`);root=true;return;}
  if(tag.uri===NS&&tag.local===(rootName==='urlset'?'url':'sitemap')) {if(current)throw Error('Nested entry');current={alternates:{}};return;}
  if(!current)return;
  if(tag.uri===NS&&['loc','lastmod','changefreq','priority'].includes(tag.local)) {if(field || Object.hasOwn(current,tag.local))throw Error('Duplicate field');field=tag.local;text='';}
  if(tag.uri===XHTML&&tag.local==='link') {const a=Object.fromEntries(Object.values(tag.attributes).map(x=>[x.local,x.value]));if(a.rel==='alternate'&&a.hreflang){if(current.alternates[a.hreflang])throw Error('Duplicate alternate');current.alternates[a.hreflang]=a.href;}}
 });
 parser.on('text',s=>{if(field)text+=s});
 parser.on('closetag',tag=>{
  if(field && tag.uri===NS&&tag.local===field){current[field]=text.trim();field=null;}
  if(current&&tag.uri===NS&&tag.local===(rootName==='urlset'?'url':'sitemap')) {if(!current.loc)throw Error('Missing loc');current.alternates=Object.fromEntries(Object.entries(current.alternates).sort());results.push(current);current=null;}
 });
 parser.write(xml).close();if(!root||!results.length)throw Error('Empty sitemap');return results;
}
/** Compare content values, including x-default, all dates and XML priority. */
export function compareSitemapEntries(before, after) {
 const a=new Map(), b=new Map();
 for(const [rows,map,label] of [[before,a,'baseline'],[after,b,'candidate']]) for(const row of rows){if(map.has(row.loc))throw Error(`Duplicate ${label} URL: ${row.loc}`);map.set(row.loc,row);}
 const errors=[];
 for(const [url,row] of a){const next=b.get(url);if(!next)errors.push(`Missing: ${url}`);else if(JSON.stringify(row)!==JSON.stringify(next))errors.push(`Changed metadata: ${url}`);}
 for(const url of b.keys())if(!a.has(url))errors.push(`Unexpected: ${url}`);
 return errors;
}
