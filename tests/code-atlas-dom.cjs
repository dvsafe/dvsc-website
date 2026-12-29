// Browser-independent full-rendered-DOM regression test: install jsdom 26.1.0
// into an isolated directory and expose it via NODE_PATH. No public-site dependency.
const {JSDOM}=require('jsdom'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const base=path.join(__dirname,'..','public');
const usFiles=['data.js','zip-data.js','zip-search.js','map-data.js','local-data.js','supplemental-data.js','app.js'];
const caFiles=['data.js','postal.js','map-data.js','cities.js','app.js'];
function load(dir,files,fragment=''){
 const root=path.join(base,dir),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const code=files.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n');
 const dom=new JSDOM(html,{url:'https://dvsafe.org/'+dir+'/' +fragment,runScripts:'outside-only',pretendToBeVisual:true});
 dom.window.HTMLElement.prototype.scrollIntoView=function(){};dom.window.eval(code);return dom;
}
const read=(dom,s)=>dom.window.document.querySelector(s);
const texts=(dom,s)=>[...dom.window.document.querySelectorAll(s)].map(x=>x.textContent);
const links=(dom,s)=>[...dom.window.document.querySelectorAll(s)].map(a=>a.getAttribute('href'));
function select(dom,s,value){let e=read(dom,s);e.value=value;e.dispatchEvent(new dom.window.Event('change',{bubbles:true}));}
function submit(dom,form,input,value){read(dom,input).value=value;read(dom,form).dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));}
function data(dir,files,expr){let c=vm.createContext({});for(const f of files)vm.runInContext(fs.readFileSync(path.join(base,dir,f),'utf8'),c);return vm.runInContext(expr,c);}
const U=data('dvsc-code-atlas',['data.js','local-data.js','supplemental-data.js','zip-data.js'],'({STATES,LOCAL_DATA,ZIP_DATA})');
const C=data('dvsc-canada-code-directory',['data.js','cities.js'],'({JURISDICTIONS,CITIES})');
const us=load('dvsc-code-atlas',usFiles,'#state=MA&zip=02445');
const ca=load('dvsc-canada-code-directory',caFiles,'#province=BC&postal=V6B');
const town=d=>read(d,'#local-result h4')?.textContent;
const city=d=>read(d,'.city-card h4')?.textContent;
assert.equal(town(us),'Brookline');assert(links(us,'#local-result a').includes('https://www.brooklinema.gov/172/Building-Department'));
assert(!links(us,'#state-panel a').some(l=>/chelmsfordma\.gov|ecode360\.com\/CH1747/.test(l)));
select(us,'#local-jump','ma-chelmsford');assert.equal(town(us),'Chelmsford');select(us,'#local-jump','');assert.equal(town(us),undefined);read(us,'button[data-local-entry="ma-brookline"]').click();assert.equal(town(us),'Brookline');
const samples=[['01824','MA','Chelmsford'],['02108','MA',undefined],['12207','NY',undefined],['14202','NY',undefined],['10001','NY','New York City'],['11201','NY','New York City'],['10451','NY','New York City'],['10301','NY','New York City'],['80202','CO',undefined],['67202','KS',undefined],['89101','NV',undefined],['03060','NH','Nashua'],['03101','NH',undefined],['84043','UT',undefined],['02445-1234','MA','Brookline']];
for(const [zip,state,expected] of samples){submit(us,'#zip-search','#zip',zip);assert.equal(read(us,'#state-jump').value,state,zip);assert.equal(town(us),expected,zip);if(!expected)assert.equal(read(us,'#local-result h4'),null,zip);}
const wrong=load('dvsc-code-atlas',usFiles,'#state=MA&zip=10001&local=ma-chelmsford');assert.equal(read(wrong,'#state-jump').value,'NY');assert.equal(town(wrong),'New York City');assert(!wrong.window.location.hash.includes('ma-chelmsford'));wrong.window.close();
const explicit=load('dvsc-code-atlas',usFiles,'#state=MA&zip=02445&local=ma-chelmsford');assert.equal(town(explicit),'Chelmsford');explicit.window.close();
submit(us,'#zip-search','#zip','123');assert(read(us,'#zip-status').textContent.includes('five-digit'));assert(!read(us,'#local-result'));
let localCount=0;
for(const [state,v] of Object.entries(U.STATES)){
 select(us,'#state-jump',state);assert.equal(read(us,'#state-panel h2').textContent,v.name);
 assert.equal(town(us),undefined,state+' unexpectedly auto-selected a locality');
 assert.equal(read(us,'#zip').value,'');
 const d=U.LOCAL_DATA[state];
 for(const entry of [...d.counties,...d.municipalities]){
  // The same navigation function called by the actual local controls.
  us.window.navigateLocal(entry.id);
  assert.equal(town(us),entry.name,state+' '+entry.id);
  for(const link of entry.links)assert(links(us,'#local-result a').includes(link.url),state+' '+entry.id+' missing own link '+link.url);
  localCount++;
 }
}
assert.equal(city(ca),undefined);assert(!links(ca,'#result a').some(l=>l.includes('vancouver.ca')));
select(ca,'#local-city-jump','vancouver');assert.equal(city(ca),'Vancouver');assert(ca.window.location.hash.includes('postal=V6B'));assert.equal(ca.window.document.querySelectorAll('.city-card').length,1);
select(ca,'#local-city-jump','surrey');assert.equal(city(ca),'Surrey');assert(!links(ca,'#result a').some(l=>l.includes('vancouver.ca')));
select(ca,'#local-city-jump','');assert.equal(city(ca),undefined);assert.equal(read(ca,'#postal').value,'V6B');
submit(ca,'#postal-search','#postal','Y1A');assert.equal(read(ca,'#province-jump').value,'YT');assert.equal(city(ca),undefined);assert(!links(ca,'#result a').some(l=>l.includes('whitehorse.ca')));select(ca,'#local-city-jump','whitehorse');assert.equal(city(ca),'Whitehorse');
const caWrong=load('dvsc-canada-code-directory',caFiles,'#province=BC&postal=K1A&city=vancouver');assert.equal(read(caWrong,'#province-jump').value,'ON');assert.equal(city(caWrong),undefined);assert(!caWrong.window.location.hash.includes('vancouver'));caWrong.window.close();
for(const [key,j] of Object.entries(C.JURISDICTIONS)){
 select(ca,'#province-jump',key);assert.equal(read(ca,'#result h2').textContent,j.name);assert.equal(city(ca),undefined);assert.equal(read(ca,'#postal').value,'');
}
for(const [id,c] of Object.entries(C.CITIES)){
 select(ca,'#city-jump',id);assert.equal(read(ca,'#province-jump').value,c.province);assert.equal(city(ca),c.name);assert.equal(ca.window.document.querySelectorAll('.city-card').length,1);assert(links(ca,'.city-card a').includes(c.url));
}
console.log('Rendered DOM regressions passed: 51 US state/DC routes, '+localCount+' named local resources, 13 Canadian provinces/territories, '+Object.keys(C.CITIES).length+' city routes, mismatched and normal postcode share URLs, unrelated cities, manual choice and invalid inputs.');
us.window.close();ca.window.close();
