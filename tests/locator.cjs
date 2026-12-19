const assert=require('node:assert/strict'), fs=require('node:fs'), c=require('../public/locator/core.js'), p=require('../public/locator/zip-points.json');
const snapshot=c.parseCSV(fs.readFileSync('tests/fixtures/locator-listings.csv','utf8'));
// Keep the U.S. fixture independent of Canadian listings, tested separately below.
const rows=snapshot.filter((row,index)=>index===0||!c.normalizePostal(row[3]));
const v=c.validate(rows,p);assert.equal(v.issues.length,0);assert.equal(v.listings.length,4);
assert.equal(c.search(v.listings,p['48178'])[0].name,'Clean & Green Dryer Vent Experts, LLC');
assert.equal(c.search(v.listings,p['32922'])[0].radius,50);assert.equal(c.search(v.listings,p['10001']).length,0);
const point=[0,60/3958.7613*180/Math.PI];const listing={name:'Boundary',point:[0,0],radius:50};
assert.equal(c.search([listing],point).length,0);listing.radius=75;assert.equal(c.search([listing],point).length,1);
assert.equal(c.distance([0,0],[0,0]),0);assert.equal(c.normalizeZip('02108'),'02108');assert.equal(c.normalizeZip('2108'),null);
assert.equal(c.safeWebsite('javascript:alert(1)'),'');assert.throws(()=>c.parseCSV('"bad'));
assert.deepEqual(c.parseCSV('a,b\r\n"one,two","a""b"'),[['a','b'],['one,two','a"b']]);
const hidden=structuredClone(rows);hidden[1][8]='No';assert.equal(c.validate(hidden,p).listings.length,3);
const blank=Array.from({length:1996},()=>['','','','','','','','50','No']);assert.equal(c.validate([...rows.slice(0,5),...blank],p).listings.length,4);
const phone=structuredClone(rows);phone[1][4]='555-0100';assert.equal(c.validate(phone,p).listings[0].phone,'555-0100');
console.log('Locator checks passed: ZIP lookup, radius adjustment, no match, hidden records, 2,000 rows, CSV quoting, phone edits, invalid URLs.');
const ca=require('../public/locator/canada/K1A.json');
assert.equal(c.normalizePostal('k1a 0b1'),'K1A0B1');assert.equal(c.normalizePostal('K1A0B1'),'K1A0B1');assert.equal(c.normalizePostal('12345'),null);assert.equal(c.normalizePostal('D1A 0B1'),null);
assert.ok(ca.K1A0B1);assert.ok(ca.K1A0B1[0]>45&&ca.K1A0B1[0]<46);
const sample=[c.headers,['Test Canadian business','Ottawa','ON','k1a 0b1','613-555-0100','https://example.com','','50','Yes']];
const cv=c.validate(sample,ca);assert.equal(cv.issues.length,0);assert.equal(cv.listings[0].country,'CA');assert.equal(c.search(cv.listings,ca.K1A0B1).length,1);assert.equal(c.search(cv.listings.filter(x=>x.country==='US'),ca.K1A0B1).length,0);
assert.ok(v.listings.every(x=>x.country==='US'));console.log('Canada checks passed: full postal codes, spaces/case, province validation, miles, country separation.');

assert.equal(c.search(v.listings,p['01601'])[0].name,'Dryer Vent Wizard of Central MA');
assert.equal(c.search(v.listings,p['28173'])[0].name,'Dryer Vent Wizard of Greater Charlotte');

// Exercise the published service flags independently of the live business roster.
for(const zip of ['48178','K1A0B1']){
 const pts={[zip]:[40,-80,'City',zip==='48178'?'MI':'ON']};
 const row=(name,v,a,visible='Yes')=>[name,'City',pts[zip][3],zip,'555-0100','','',50,visible,v,a];
 const header=[...c.headers,...c.serviceHeaders];
 const sample=c.validate([header,row('V','Yes','No'),row('A','No','Yes'),row('B','Yes','Yes'),row('Hide','Yes','Yes','No')],pts);
 assert.deepEqual(sample.issues,[]);
 for(const [service,names] of [['vent','BV'],['repair','AB'],['both','B']]){
  assert.equal(c.search(sample.listings,pts[zip],service).map(x=>x.name).join(''),names);
 }
 assert.equal(c.validate([header,row('None','No','No'),row('Unknown','','')],pts).listings.length,0);
 assert.throws(()=>c.validate([header.slice(0,-1)],pts));
}
assert.equal(c.search(v.listings,p['48178'],'repair').length,0);
console.log('Service filters passed for both countries, including hidden and legacy listings.');
