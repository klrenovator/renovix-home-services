import test from 'node:test';
import assert from 'node:assert/strict';
import {checkAreaSchema} from '../lib/qa/putrajaya-schema.mjs';
function html(lang,slug,place,canonical){const url=`https://renovixhomeservices.my/${lang}/areas/selangor/${slug}/`;return `<link rel="canonical" href="${canonical??url}"><script type="application/ld+json">${JSON.stringify({'@graph':[{'@id':url+'#service',areaServed:place}]})}</script>`;}
test('Putrajaya must not be contained within Selangor',()=>{
 assert.deepEqual(checkAreaSchema(html('en','putrajaya',{'@type':'Place',name:'Putrajaya'}),'en','putrajaya'),[]);
 assert.match(checkAreaSchema(html('en','putrajaya',{name:'Putrajaya, Selangor',containedInPlace:{name:'Selangor'}}),'en','putrajaya').join(),/incorrect administrative/);
});
test('existing URL and neighbouring state containment remain intact',()=>{
 assert.deepEqual(checkAreaSchema(html('zh','petaling-jaya',{name:'八打灵再也',containedInPlace:{name:'雪兰莪'}}),'zh','petaling-jaya'),[]);
 assert.match(checkAreaSchema(html('en','putrajaya',{name:'Putrajaya'},'https://example.com/'),'en','putrajaya').join(),/wrong canonical/);
 assert.match(checkAreaSchema('<html></html>','en','putrajaya').join(),/missing unique/);
});
