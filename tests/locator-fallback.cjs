const assert=require('node:assert/strict'),fs=require('node:fs');
const core=require('../public/locator/core.js'),{create}=require('../public/locator/feed.js');
const points=JSON.parse(fs.readFileSync('public/locator/zip-points.json'));
Object.assign(points,JSON.parse(fs.readFileSync('public/locator/canada/M4C.json')));
const snapshot=fs.readFileSync('tests/fixtures/locator-listings.csv','utf8');
function prepare(csv){const r=core.validate(core.parseCSV(csv),points);if(r.issues.length)throw Error(r.issues.join('\n'));return r;}
const actual=prepare(snapshot);assert(actual.listings.length>=4);
const header=core.headers.join(','),us='Test US,Washington,DC,20036,2025550100,https://example.org,,50,Yes',ca='Test Canada,Toronto,ON,M4C 1E3,4165550100,https://example.org,,50,Yes';
const fixture=header+'\n'+us+'\n'+ca+'\nHidden Business,Washington,DC,20036,2025550101,https://example.org,,50,No';
const config={csvUrl:'google',snapshot:'backup'},map=new Map(),storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};
let online=true,live=fixture,backup=fixture;
const load=async url=>{if(url==='google'){if(!online)throw Error('Google unavailable');return live;}if(!backup)throw Error('Snapshot unavailable');return backup;};
(async()=>{
 let feed=create({load,prepare,config,storage});let r=await feed.refresh();assert.equal(r.source,'live');assert.equal(map.size,1);
 online=false;r=await feed.refresh();assert.equal(r.source,'saved');assert.equal(core.search(r.listings,points['20036'])[0].name,'Test US');assert.equal(core.search(r.listings,points['M4C1E3'])[0].name,'Test Canada');
 feed=create({load,prepare,config,storage});r=await feed.refresh();assert.equal(r.source,'saved');
 map.clear();feed=create({load,prepare,config,storage});r=await feed.refresh();assert.equal(r.source,'snapshot');
 const blocked={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};
 feed=create({load,prepare,config,storage:blocked});r=await feed.refresh();assert.equal(r.source,'snapshot');
 online=true;live='<html>temporary error</html>';feed=create({load,prepare,config,storage});r=await feed.refresh();assert.equal(r.source,'snapshot');assert.equal(map.size,0);
 live=header; r=await feed.refresh();assert.equal(r.source,'live');assert.equal(r.listings.length,0);online=false;r=await feed.refresh();assert.equal(r.listings.length,0,'Do not resurrect removed listings');
 online=true;live=fixture;r=await feed.refresh();assert.equal(r.source,'live');assert.equal(r.listings.length,2);
 online=false;backup=null;map.clear();feed=create({load,prepare,config,storage});await assert.rejects(feed.refresh());
 console.log('PASS: live feed, outage, U.S./Canada searches, returning/new visitor backup, blocked storage, malformed feed, valid empty feed, recovery, total failure. Fixture snapshot:',actual.listings.length,'visible listings.');
})();
