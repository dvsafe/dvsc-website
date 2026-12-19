(function(root){
'use strict';
const radii=[15,20,25,30,35,50,75,100,150];
const headers=['Company name','City','State','ZIP code','Public phone','Website','Public email','Radius (miles)','Show in locator'];
const serviceHeaders=['Dryer Vent Services','Appliance Repair'];
function parseCSV(text){
 const rows=[];let row=[],field='',quoted=false;
 text=text.replace(/^\uFEFF/,'');
 for(let i=0;i<text.length;i++){const c=text[i];
  if(c==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++;}else if(quoted)quoted=false;else if(!field)quoted=true;else throw Error('Unexpected quotation mark in CSV.');}
  else if(c===','&&!quoted){row.push(field);field='';}
  else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);rows.push(row);row=[];field='';}
  else field+=c;
 }
 if(quoted)throw Error('Unclosed quotation mark in CSV.');
 if(field||row.length){row.push(field);rows.push(row);}return rows;
}
function normalizeZip(value){const z=String(value??'').trim();return /^\d{5}(?:-\d{4})?$/.test(z)?z.slice(0,5):null;}
function normalizePostal(value){const z=String(value??'').toUpperCase().replace(/\s/g,'');return /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]\d[ABCEGHJ-NPRSTV-Z]\d$/.test(z)?z:null;}
function safeWebsite(value){if(!value)return '';try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}}
function validate(rows,points){
 if(!rows.length)throw Error('The listing file is empty.');
 const cols=rows[0].map(x=>String(x).trim());
 if(headers.some(h=>!cols.includes(h)))throw Error('The listing file does not have the expected column headings.');
 const services=serviceHeaders.map(h=>cols.indexOf(h));
 const legacy=services.every(i=>i<0);
 if(!legacy&&services.includes(-1))throw Error('Incomplete service headings.');
 const index=headers.map(h=>cols.indexOf(h)),listings=[],issues=[],seen=new Set();
 rows.slice(1).forEach((row,i)=>{
  const v=index.map(n=>String(row[n]??'').trim());if(!v[0])return;
  if(v[8].toLowerCase()==='no'||!v[8])return;
  if(v[8].toLowerCase()!=='yes'){issues.push(`Row ${i+2}: choose Yes or No.`);return;}
  // Nine-column snapshots predate repair listings. Never infer repair eligibility.
  const flags=legacy?['yes','no']:services.map(n=>String(row[n]??'').trim().toLowerCase());
  if(!flags.every(s=>['yes','no'].includes(s))||!flags.includes('yes')){
   issues.push(`Row ${i+2}: confirm both service flags and at least one service.`);return;
  }
  const zip=normalizeZip(v[3])||normalizePostal(v[3]),radius=Number(v[7]);
  if(!zip||!points[zip]){issues.push(`Row ${i+2}: ZIP or postal code is missing or not in the coordinate file.`);return;}
  if(!radii.includes(radius)){issues.push(`Row ${i+2}: select an approved radius.`);return;}
  if(!v[1]||!v[2]||!v[4]){issues.push(`Row ${i+2}: company city, state and public phone are required.`);return;}
  if(v[2].toUpperCase()!==points[zip][3]){issues.push(`Row ${i+2}: state/province does not match the ZIP/postal code.`);return;}
  const website=safeWebsite(v[5]);if(v[5]&&!website){issues.push(`Row ${i+2}: website must start with https:// or http://.`);return;}
  if(v[6]&&!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(v[6])){issues.push(`Row ${i+2}: public email is not valid.`);return;}
  const key=v[0].toLowerCase()+'|'+zip;if(seen.has(key)){issues.push(`Row ${i+2}: duplicate company and ZIP.`);return;}seen.add(key);
  listings.push({vent:flags[0]==='yes',repair:flags[1]==='yes',name:v[0],city:v[1],state:v[2].toUpperCase(),zip,phone:v[4],website,email:v[6],radius,country:normalizeZip(zip)?'US':'CA',point:points[zip]});
 });return {listings,issues};
}
function distance(a,b){const rad=Math.PI/180,dl=(b[0]-a[0])*rad,dg=(b[1]-a[1])*rad;const h=Math.sin(dl/2)**2+Math.cos(a[0]*rad)*Math.cos(b[0]*rad)*Math.sin(dg/2)**2;return 3958.7613*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,h))));}
function search(listings,point,service='vent'){
 return listings.filter(x=>service==='both'?x.vent&&x.repair:service==='repair'?x.repair:service==='vent'&&x.vent!==false).map(x=>({...x,distance:distance(point,x.point)})).filter(x=>x.distance<=x.radius+1e-9).sort((a,b)=>a.distance-b.distance||a.name.localeCompare(b.name));}
root.DVSCLocator={radii,headers,serviceHeaders,parseCSV,normalizeZip,normalizePostal,safeWebsite,validate,distance,search};
if(typeof module!=='undefined')module.exports=root.DVSCLocator;
})(typeof window==='undefined'?globalThis:window);
