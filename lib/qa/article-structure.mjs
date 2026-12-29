/** Mechanical guard, not an editorial score, independent review or proof of accuracy. */
export function articleStructureIssues(articles) {
 const errors=[], seen=new Set();
 const nonempty=value=>typeof value==='string' && value.trim().length>0;
 const placeholder=/\b(?:lorem ipsum|editorial draft|not approved for publication|todo)\b/i;
 function text(value,label) { if(!nonempty(value)) errors.push(`${label}: empty`); else if(placeholder.test(value)) errors.push(`${label}: placeholder`); }
 if(!Array.isArray(articles) || !articles.length) return ['article registry empty or invalid'];
 for(const article of articles) {
  if(!article || !nonempty(article.slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {errors.push('invalid article slug');continue;}
  const id=article.slug;
  if(seen.has(id))errors.push(`${id}: duplicate slug`);seen.add(id);
  for(const lang of ['en','ms','zh']) {
   const t=article[lang], tag=`${id} [${lang}]`;
   if(!t||typeof t!=='object'){errors.push(`${tag}: missing locale`);continue;}
   for(const k of ['title','metaDescription','h1','excerpt','question','answer','closing'])text(t[k],`${tag}.${k}`);
   if(!Array.isArray(t.keyPoints)||!t.keyPoints.length)errors.push(`${tag}: missing key points`);
   else t.keyPoints.forEach((v,i)=>text(v,`${tag}.keyPoints[${i}]`));
   if(!Array.isArray(t.sections)||!t.sections.length)errors.push(`${tag}: missing sections`);
   else for(const [i,section] of t.sections.entries()){
    text(section?.heading,`${tag}.sections[${i}].heading`);
    if(!Array.isArray(section?.blocks)||!section.blocks.length){errors.push(`${tag}.sections[${i}]: no blocks`);continue;}
    for(const [j,block] of section.blocks.entries()){
     const at=`${tag}.sections[${i}].blocks[${j}]`;
     if(!block || typeof block!=='object'){errors.push(`${at}: invalid block`);continue;}
     if(block.type==='paragraph')text(block.text,`${at}.text`);
     else if(block.type==='callout'){text(block.title,`${at}.title`);text(block.text,`${at}.text`);}
     else if(block.type==='list') {if(!Array.isArray(block.items)||!block.items.length)errors.push(`${at}: empty list`);else block.items.forEach((v,n)=>text(v,`${at}.items[${n}]`));}
     else if(block.type==='steps') {if(!Array.isArray(block.items)||!block.items.length)errors.push(`${at}: empty steps`);else block.items.forEach((v,n)=>{text(v?.title,`${at}.steps[${n}].title`);text(v?.description,`${at}.steps[${n}].description`)});}
     else if(block.type==='pricing') {if(!Array.isArray(block.pricingIds)||!block.pricingIds.length)errors.push(`${at}: empty pricing`);}
     else if(block.type==='table') {if(!Array.isArray(block.columns)||!block.columns.length||!Array.isArray(block.rows)||!block.rows.length)errors.push(`${at}: empty table`);else {block.columns.forEach((v,n)=>text(v,`${at}.columns[${n}]`));block.rows.forEach((row,n)=>{if(!Array.isArray(row)||row.length!==block.columns.length)errors.push(`${at}.rows[${n}]: wrong width`);else row.forEach((v,m)=>text(v,`${at}.rows[${n}][${m}]`));});}}
     else errors.push(`${at}: unknown block type`);
    }
   }
   if(!Array.isArray(t.faqs)||!t.faqs.length)errors.push(`${tag}: missing FAQ`);
   else t.faqs.forEach((f,i)=>{text(f?.question,`${tag}.faqs[${i}].question`);text(f?.answer,`${tag}.faqs[${i}].answer`)});
  }
 }
 return errors;
}
