import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const original=readFileSync('i18n/seo.ts','utf8');
const stub=`const languages=[{code:'en',hreflang:'en-MY',ogLocale:'en_MY'},{code:'ms',hreflang:'ms-MY',ogLocale:'ms_MY'},{code:'zh',hreflang:'zh-MY',ogLocale:'zh_MY'}];const siteConfig={url:'https://renovixhomeservices.my'};const getDictionary=()=>({meta:{siteName:'Renovix'}});`;
const js=ts.transpileModule(original,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020}}).outputText.replace(/import \{ languages \} from "@\/data\/languages";\s*/,'').replace(/import \{ siteConfig \} from "@\/data\/site";\s*/,'').replace(/import \{ getDictionary \} from "\.\/index";\s*/,'');
const {buildPageMetadata}=await import(`data:text/javascript;base64,${Buffer.from(stub+js).toString('base64')}`);
const args={lang:'ms',path:'/blog/test/',title:'Title',description:'Description'};
test('partial locale does not point x-default at an unpublished English page',()=>{
 const m=buildPageMetadata({...args,availableLanguages:['ms']});
 assert.equal(m.alternates.languages['ms-MY'],'https://renovixhomeservices.my/ms/blog/test/');
 assert.equal(m.alternates.languages['x-default'],undefined);
 assert.equal(m.robots.index,true);
});
test('empty coverage is noindex and does not invent alternates',()=>{
 const m=buildPageMetadata({...args,availableLanguages:[]});assert.equal(m.robots.index,false);assert.deepEqual(m.alternates.languages,{});
});
test('published English remains the x-default',()=>{
 const m=buildPageMetadata({...args,availableLanguages:['en','ms']});assert.equal(m.alternates.languages['x-default'],'https://renovixhomeservices.my/en/blog/test/');
});
