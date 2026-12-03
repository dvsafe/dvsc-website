const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const path=require('node:path');const root=path.join(__dirname,'..','public','dvsc-dryer-code-lookup');const {lookup}=require(path.join(root,'search.js'));
const a=vm.runInNewContext(fs.readFileSync(path.join(root,'data.js'),'utf8')+'\nDVSC_DATA');let count=0;
for(const r of a)for(const c of r.codes){
 for(const [q,b] of [[c,'All brands'],[c,r.brand],[r.brand+' '+c,'All brands'],[r.brand+' '+c,r.brand]])assert(lookup(q,b,a).some(x=>x.record===r),JSON.stringify([q,b,r.id]));
 count++;
}
for(const q of ['DVE45R6300W/A3','Samsung DVE45R6300W/A3'])for(const b of ['All brands','Samsung'])assert(lookup(q,b,a).some(x=>x.record.id==='samsungtest'),q);
for(const q of ['DLEX4000W','DLEX7600WE','796.8156ABC','DV22N6850HX','DV45DG6000AB'])assert(lookup(q,'All brands',a).some(x=>x.kind==='Model / scope match'),q);
for(const q of ['DVE45R6399W/A3','DLEX7600WQ','DLEX4000 word','DV22N6850JX'])assert.equal(lookup(q,'All brands',a).length,0,q);
for(const q of ['---','???','Samsung Ct'])assert.equal(lookup(q,'LG',a).length,0,q);
assert.equal(lookup('---','All brands',a).length,0);
assert.equal(lookup('','All brands',a).length,a.length);
assert(lookup('','Samsung',a).every(x=>x.record.brand==='Samsung'));
console.log('Passed', count, 'stored code occurrences in 4 input modes, plus model, negative, and browse checks');
assert.deepEqual(lookup('DV45DG6000AB','Samsung',a).map(x=>x.record.id),['audit_samsung_hybrid']);
assert.deepEqual(lookup('DV22N6850HX','Samsung',a).map(x=>x.record.id),['final_samsung_hp_drive','final_samsung_hp_sensor','audit_samsung_heatpump']);
assert.deepEqual(lookup('796.80021923','Kenmore',a).map(x=>x.record.id),['kenmore']);
for(const q of ['796.80021823','796.8002A923','796.8002192','796.800219234'])assert.equal(lookup(q,'Kenmore',a).length,0,q);
console.log('Passed single-row specific Samsung models, Kenmore digit placeholders and 4 false-positive controls');
