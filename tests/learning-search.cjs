const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'../public');
global.window={};
require(path.join(root,'shared/search-index.js'));
require(path.join(root,'shared/learning-search-index.js'));
const {search}=require(path.join(root,'shared/search-core.js'));
const rows=window.DVSC_SEARCH_INDEX;
test('search leads to the right learning action and preserves current technical results',()=>{
const first={ 'learning center':'/learning-center/', 'practice test':'/learning-center/#practice','practice tests':'/learning-center/#practice','practice quiz':'/learning-center/#practice','Google Forms':'/learning-center/#practice','dryer vent exam':'/learning-center/#practice','practice module 10':'/learning-center/#practice-test-10','take the practice test 1':'/learning-center/#practice-test-1','specialist test':'/learning-center/#specialist','master assessment':'/learning-center/#master','study guide':'/learning-center/assessment-study-guide/','blower wheel':'/learning-center/assessment-study-guide/chapter-01/','dryer vent screws':'/residential-dryer-exhaust-duct-fasteners/' };
Object.entries(first).forEach(([q,url])=>assert.equal(search(rows,q)[0]?.url,url,q));
assert(search(rows,'shield plates').some(x=>x.url.endsWith('chapter-04/')));
});
test('all search result anchors exist and the Practice links stay on Google Forms',()=>{
 const html=fs.readFileSync(path.join(root,'learning-center/index.html'),'utf8');
 for(const row of rows.filter(x=>x.url.startsWith('/learning-center/#'))){const id=row.url.split('#')[1];assert.equal(html.split('id="'+id+'"').length,2,id);}
 assert.equal(rows.filter(x=>x.url.startsWith('/learning-center/#practice-test-')).length,11);
 assert.equal(rows.filter(x=>x.url.includes('/assessment-study-guide/chapter-')).length,11);
 const formLinks=[...html.matchAll(/href="(https:\/\/docs\.google\.com\/forms\/[^"]+)">([^<]+)<\/a>/g)];
 const count=label=>formLinks.filter(x=>x[2].startsWith(label)).length;
 assert.equal(count('Start Practice Test'),12);
 assert.equal(new Set(formLinks.map(x=>x[1])).size,11);
});
const specialist='./specialist-claim/';
const master='https://script.google.com/macros/s/AKfycbx8tG4_uDtPOQrWzwYUwJkbZAdv__i3czbvsITItGzlcS7uiwqInqD9cS3A72-KRiejnQ/exec';
test('Specialist starts at the claim page and Master at the bonus score page',()=>{
 const hub=fs.readFileSync(path.join(root,'learning-center/index.html'),'utf8');
 const links=[...hub.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)];
 const targets=label=>links.filter(x=>x[2]===label).map(x=>x[1]);
 assert.deepEqual(targets('Start Specialist Test'),[specialist,specialist]);
 assert.deepEqual(targets('Start Master Test'),[master]);
 assert.deepEqual(targets('Master Qualifications &amp; Test'),['#master']);
 const page=fs.readFileSync(path.join(root,'learning-center/specialist-claim/index.html'),'utf8');
 assert.match(page,/id="start"/);
 assert.match(page,/id="claim"/);
 assert.match(page,/src="\.\/starter\.mjs"/);
 assert.match(page,/You can take the quiz without signing in\.[^<]*save your work[^<]*8 hours[^<]*<\/p>\s*<button id="start"/);
});
test('optional sign-in warning precedes each direct assessment entry',()=>{
 const hub=fs.readFileSync(path.join(root,'learning-center/index.html'),'utf8');
 const warning='YOUR WORK WILL NOT BE SAVED!';
 const bounded=(html,start,end)=>{
   const i=html.indexOf(start), warnings=html.indexOf(warning,i), link=html.indexOf(end,i);
   assert(i>=0 && warnings>i && link>warnings,start);
 };
 bounded(hub,'<h1>Learning Center','https://docs.google.com/forms/');
 bounded(hub,'id="practice"','https://docs.google.com/forms/');
 const card=id=>{
   const start=hub.indexOf('id="'+id+'"');
   const end=hub.indexOf('</section>',start);
   assert(start>=0 && end>start,id);
   return hub.slice(start,end);
 };
 bounded(hub,'<h1>Learning Center',specialist);
 const entry=card('specialist').split('href="'+specialist+'"');
 assert.equal(entry.length,2);
 assert.match(entry[0],/without signing in\.[^<]*Sign in to Google[^<]*save your answers[^<]*8 hours/);
 bounded(card('master'),'id="master"',master);
 for(let i=1;i<=11;i++){
   const name='chapter-'+String(i).padStart(2,'0');
   const html=fs.readFileSync(path.join(root,'learning-center/assessment-study-guide',name,'index.html'),'utf8');
   bounded(html,'<h1>','class="learn-start"');
   const tail=html.slice(html.indexOf('class="learn-start"'));
   bounded(tail,'class="learn-start"','class="learn-action"');
 }
});
