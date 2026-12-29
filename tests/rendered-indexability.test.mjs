import test from 'node:test';
import assert from 'node:assert/strict';
import {checkRenderedMetadata} from '../lib/qa/rendered-indexability.mjs';
const paths={en:'/en/test/',ms:'/ms/test/',zh:'/zh/test/'};
const html='<head><link rel="canonical" href="https://renovixhomeservices.my/en/test/"/><link rel="alternate" hreflang="en-MY" href="https://renovixhomeservices.my/en/test/"/><link rel="alternate" hreflang="ms-MY" href="https://renovixhomeservices.my/ms/test/"/><link rel="alternate" hreflang="zh-MY" href="https://renovixhomeservices.my/zh/test/"/></head>';
const input={path:paths.en,paths,status:200,html};
test('valid metadata passes',()=>assert.deepEqual(checkRenderedMetadata(input),[]));
test('detects wrong canonical, missing locale, robots and redirects',()=>{
 assert.ok(checkRenderedMetadata({...input,html:html.replace('/en/test/','/en/wrong/')}).includes('canonical mismatch'));
 assert.ok(checkRenderedMetadata({...input,html:html.replace('hreflang="ms-MY"','hreflang="ms-XX"')}).includes('alternate ms mismatch'));
 assert.ok(checkRenderedMetadata({...input,robotsHeader:'googlebot: noindex'}).includes('noindex or none'));
 assert.ok(checkRenderedMetadata({...input,status:308}).includes('HTTP 308'));
 assert.ok(checkRenderedMetadata({...input,html:html.replace('</head>','<meta name="robots" content="none"/></head>')}).includes('noindex or none'));
});
