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
 assert.equal((html.match(/https:\/\/docs\.google\.com\/forms/g)||[]).length,12);
});
