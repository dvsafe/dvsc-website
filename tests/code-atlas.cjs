const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..','public','dvsc-code-atlas');
const {resolveZip,matchPostalMunicipalities}=require(path.join(root,'zip-search.js'));
const context=vm.createContext({});
for(const f of ['zip-data.js','local-data.js','supplemental-data.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context);
const data=vm.runInContext('({ZIP_DATA,LOCAL_DATA,TARGETED_RESOURCES})',context);
const match=(zip,state)=>Array.from(matchPostalMunicipalities(state,resolveZip(zip,data.ZIP_DATA).records,data.LOCAL_DATA),town=>town.name);
assert.deepEqual(match('02445','MA'),['Brookline']);
assert.deepEqual(match('02445-1234','MA'),['Brookline']);
assert.deepEqual(match('01824','MA'),['Chelmsford']);
assert.deepEqual(match('02108','MA'),[]);
assert.deepEqual(match('02445','NY'),[]);
assert(!data.TARGETED_RESOURCES.MA.links.some(link=>/brookline|chelmsford/i.test(link.label+' '+link.url)));
assert(data.TARGETED_RESOURCES.MA.links.some(link=>link.label.includes('M1502')));
assert(data.LOCAL_DATA.MA.sources.some(link=>link.url.includes('town-contact.htm')));
assert(data.LOCAL_DATA.MA.municipalities.find(t=>t.name==='Brookline').links.some(l=>l.url.includes('brooklinema.gov')));
assert(data.LOCAL_DATA.MA.municipalities.find(t=>t.name==='Chelmsford').links.some(l=>l.url.includes('chelmsfordma.gov')));
const fixture={MA:{municipalities:[{name:'Example',id:'first'},{name:'Example',id:'second'},{name:'New Example',id:'third'}]}};
assert.deepEqual(matchPostalMunicipalities('MA',[['MA','Example'],['NY','New Example']],fixture).map(t=>t.id),['first','second']);
assert.deepEqual(matchPostalMunicipalities('MA',[['MA','example']],fixture).map(t=>t.id),['first','second']);
assert.deepEqual(matchPostalMunicipalities('MA',[['MA','Examples']],fixture),[]);
assert.deepEqual(matchPostalMunicipalities('MA',[['NY','Example']],fixture),[]);
console.log('Code atlas ZIP/local match tests passed: Brookline, Chelmsford, unmatched, ZIP+4, same-state and ambiguity controls.');
// Scope audit (2026-12-29): no municipality-specific code/office links
// in a general state or province result. The reviewed inventory intentionally
// fails CI for a changed general-resource URL until its geographic scope has
// been checked and the inventory updated. Local entries remain separate.
const usContext=vm.createContext({});
for(const f of ['data.js','local-data.js','supplemental-data.js','zip-data.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),usContext);
const us=vm.runInContext('({STATES,LOCAL_DATA,TARGETED_RESOURCES,ZIP_DATA})',usContext);
const canadaRoot=path.join(__dirname,'..','public','dvsc-canada-code-directory');
const caContext=vm.createContext({});
for(const f of ['data.js','cities.js'])vm.runInContext(fs.readFileSync(path.join(canadaRoot,f),'utf8'),caContext);
const ca=vm.runInContext('({JURISDICTIONS,CITIES})',caContext);
const {resolvePostal}=require(path.join(canadaRoot,'postal.js'));
const statewide={
 US:Object.fromEntries(Object.keys(us.STATES).sort().map(k=>[k,[...us.STATES[k].links,...(us.TARGETED_RESOURCES[k]?.links||[]),...us.LOCAL_DATA[k].sources].map(x=>x.url).sort()])),
 CA:Object.fromEntries(Object.keys(ca.JURISDICTIONS).sort().map(k=>[k,[...ca.JURISDICTIONS[k].links,...(ca.JURISDICTIONS[k].localLinks||[])].map(x=>x.url).sort()]))
};
assert.deepEqual(statewide,JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures','code-atlas-general-source-scope.json'),'utf8')),'Review geographic scope of changed state/province resource before updating inventory');
const localOnly={
 MA:/brooklinema\.gov|chelmsfordma\.gov|ecode360\.com\/CH1747/i,
 CO:/jeffco\.us/i,DE:/newcastlede\.gov/i,KS:/jocogov\.org/i,NV:/washoecounty\.gov/i,
 NH:/nashuanh\.gov/i,NY:/nyc\.gov/i,UT:/msd\.utah\.gov/i,BC:/vancouver\.ca/i,YT:/whitehorse\.ca/i
};
for(const [k,re] of Object.entries(localOnly)){
 const general=statewide.US[k]||statewide.CA[k];assert(general.every(url=>!re.test(url)),'Wrong scope in general '+k);
}
assert.equal(Object.keys(us.STATES).length,51);assert.equal(Object.keys(us.LOCAL_DATA).length,51);assert.equal(Object.keys(ca.JURISDICTIONS).length,13);
for(const [k,l] of Object.entries(us.LOCAL_DATA)){
 const all=[...l.counties,...l.municipalities];assert.equal(new Set(all.map(e=>e.id)).size,all.length,'Duplicate local id '+k);
 assert(us.STATES[k],'Unknown local state '+k);
 for(const e of all)assert(e.name&&e.links?.length,'Incomplete local entry '+k+':'+e.id);
}
for(const [id,c] of Object.entries(ca.CITIES))assert(ca.JURISDICTIONS[c.province]&&c.name&&c.url,'Invalid city scope '+id);
for(const z of ['10001','11201','10451','10301'])assert.deepEqual(Array.from(matchPostalMunicipalities('NY',resolveZip(z,us.ZIP_DATA).records,us.LOCAL_DATA),x=>x.id),['ny-new-york-city']);
assert.equal(matchPostalMunicipalities('NY',resolveZip('12207',us.ZIP_DATA).records,us.LOCAL_DATA).length,0);
assert.deepEqual(Array.from(matchPostalMunicipalities('NH',resolveZip('03060',us.ZIP_DATA).records,us.LOCAL_DATA),x=>x.id),['nh-nashua']);
assert.equal(matchPostalMunicipalities('NH',resolveZip('03101',us.ZIP_DATA).records,us.LOCAL_DATA).length,0);
for(const [zip,records] of Object.entries(us.ZIP_DATA)){
 const result=resolveZip(zip,us.ZIP_DATA);assert.equal(result.status,'found');
 assert.deepEqual(result.states,Array.from(new Set(records.map(r=>r[0]))));
 for(const state of result.states)for(const m of matchPostalMunicipalities(state,result.records,us.LOCAL_DATA))assert(us.LOCAL_DATA[state].municipalities.includes(m),'Cross-state match '+zip);
}
const caSamples={A1A:'NL',B3H:'NS',C1A:'PE',E1C:'NB',G1R:'QC',H2X:'QC',J8X:'QC',K1A:'ON',L5B:'ON',M5V:'ON',N2L:'ON',P3E:'ON',R3C:'MB',S7K:'SK',T2P:'AB',V6B:'BC',Y1A:'YT',X0A:'NU',X0B:'NU',X0C:'NU',X0E:'NT',X0G:'NT',X1A:'NT'};
for(const [prefix,province] of Object.entries(caSamples)){
 assert.equal(resolvePostal(prefix).key,province);assert.equal(resolvePostal(prefix+' 1A1').key,province);
}
assert.equal(resolvePostal('X9Z').status,'unknown');assert.equal(resolvePostal('02445').status,'invalid');
console.log('Audited general-resource scope for all 64 jurisdictions; checked '+Object.keys(us.ZIP_DATA).length+' U.S. ZIP records and '+Object.keys(caSamples).length+' Canadian prefix routing branches.');
