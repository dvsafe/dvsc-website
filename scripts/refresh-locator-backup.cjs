#!/usr/bin/env node
'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
async function main(){
 const dir=path.resolve(process.argv[2]||'public/locator'),check=process.argv.includes('--check-only');
 const core=require(path.join(dir,'core.js'));
 const config=JSON.parse(await fs.readFile(path.join(dir,'config.json'),'utf8'));
 if(!config.csvUrl)throw Error('Missing public Google CSV URL');
 const response=await fetch(config.csvUrl,{signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error('Google CSV HTTP '+response.status);
 const csv=await response.text();if(csv.length>5000000)throw Error('CSV exceeds 5 MB');
 const rows=core.parseCSV(csv),cols=(rows[0]||[]).map(x=>x.trim());
 const points=JSON.parse(await fs.readFile(path.join(dir,'zip-points.json'),'utf8'));
 const code=cols.indexOf('ZIP code'),show=cols.indexOf('Show in locator');
 const prefixes=new Set(rows.slice(1).filter(r=>String(r[show]||'').trim().toLowerCase()==='yes').map(r=>core.normalizePostal(r[code])).filter(Boolean).map(x=>x.slice(0,3)));
 for(const prefix of prefixes)Object.assign(points,JSON.parse(await fs.readFile(path.join(dir,'canada',prefix+'.json'),'utf8')));
 const result=core.validate(rows,points);if(result.issues.length)throw Error(result.issues.join('; '));
 if(!check){const temp=path.join(dir,'.listings-'+process.pid+'.tmp');try{await fs.writeFile(temp,publicCSV(result.listings),{mode:0o644});await fs.rename(temp,path.join(dir,'listings.csv'));}finally{await fs.rm(temp,{force:true});}}
 function publicCSV(listings){
 const quote=v=>'"'+String(v).replace(/"/g,'""')+'"';
 return [[...core.headers,...core.serviceHeaders],...listings.map(v=>[v.name,v.city,v.state,v.zip,v.phone,v.website,v.email,v.radius,'Yes',v.vent?'Yes':'No',v.repair?'Yes':'No'])].map(row=>row.map(quote).join(',')).join('\n')+'\n';
}
 console.log(new Date().toISOString()+' '+(check?'Validated':'Updated')+' backup: '+result.listings.length+' visible businesses');
}
main().catch(e=>{console.error(new Date().toISOString()+' Backup unchanged: '+e.message);process.exitCode=1;});
