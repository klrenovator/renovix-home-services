import test from 'node:test';
import assert from 'node:assert/strict';
import {articleStructureIssues} from '../lib/qa/article-structure.mjs';
const text={title:'Title',metaDescription:'Summary',h1:'Heading',excerpt:'Excerpt',question:'Question?',answer:'Answer',closing:'Contact',keyPoints:['One point'],sections:[{heading:'Section',blocks:[{type:'paragraph',text:'Body'}]}],faqs:[{question:'What?',answer:'This.'}]};
const article={slug:'test',en:text,ms:text,zh:text};
test('complete locale structure accepted without claiming factual quality',()=>assert.deepEqual(articleStructureIssues([article]),[]));
test('missing translations, duplicate slugs, blanks and draft markers blocked',()=>{
 assert.ok(articleStructureIssues([{...article,ms:undefined}]).some(x=>x.includes('missing locale')));
 assert.ok(articleStructureIssues([article,article]).some(x=>x.includes('duplicate slug')));
 assert.ok(articleStructureIssues([{...article,en:{...text,answer:' '}}]).some(x=>x.includes('answer: empty')));
 assert.ok(articleStructureIssues([{...article,zh:{...text,closing:'Editorial draft'}}]).some(x=>x.includes('placeholder')));
});
test('empty sections, unknown block types and malformed tables blocked',()=>{
 assert.ok(articleStructureIssues([{...article,en:{...text,sections:[]}}]).some(x=>x.includes('missing sections')));
 assert.ok(articleStructureIssues([{...article,en:{...text,sections:[{heading:'X',blocks:[{type:'unknown'}]}]}}]).some(x=>x.includes('unknown block')));
 assert.ok(articleStructureIssues([{...article,en:{...text,sections:[{heading:'X',blocks:[{type:'table',columns:['A','B'],rows:[['A']]}]}]}}]).some(x=>x.includes('wrong width')));
});
