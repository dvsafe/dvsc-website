/* Postal matches are navigation hints, never automatic AHJ determinations. */
function normalizeZip(value){const s=String(value).trim();return /^\d{5}(?:-?\d{4})?$/.test(s)?s.slice(0,5):null;}
function resolveZip(value,data){const zip=normalizeZip(value);if(!zip)return {status:'invalid'};const records=data[zip];if(!records)return {status:'missing',zip};return {status:'found',zip,records,states:[...new Set(records.map(r=>r[0]))]};}
// Match only explicit, same-state municipal names. A postal name is a navigation
// suggestion, never evidence of the property's municipal boundary or AHJ.
function matchPostalMunicipalities(state,records,localData){
 const key=value=>String(value).normalize('NFC').trim().toLocaleLowerCase('en-US');
 const names=new Set(records.filter(r=>r[0]===state).map(r=>key(r[1])));
 return (localData[state]?.municipalities||[]).filter(t=>[t.name,...(t.postalNames||[])].some(name=>names.has(key(name))));
}
if(typeof module!=='undefined')module.exports={normalizeZip,resolveZip,matchPostalMunicipalities};
