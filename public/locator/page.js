(async()=>{
'use strict';
const core=window.DVSCLocator,form=document.getElementById('locator-form'),input=document.getElementById('locator-zip'),status=document.getElementById('locator-status'),results=document.getElementById('locator-results'),notice=document.getElementById('locator-notice');
const country=document.body.dataset.country||'US';
let prefixes;const shards=new Map();
async function loadPostal(code){const prefix=code.slice(0,3);if(!prefixes.includes(prefix))return;if(!shards.has(prefix))shards.set(prefix,load('/locator/canada/'+prefix+'.json',true).then(data=>Object.assign(points,data)).catch(e=>{shards.delete(prefix);throw e;}));await shards.get(prefix);}
let points,config,feed,ready,listings=[],issues=[],loadedAt=0,localPreview=false;
const load=async(url,json=false,timeout=15000)=>{
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
 try{const r=await fetch(url,{cache:'no-store',signal:controller.signal});if(!r.ok)throw Error('Unable to load locator data.');return await (json?r.json():r.text());}finally{clearTimeout(timer);}
};
async function prepare(csv){
 const rows=core.parseCSV(csv);const cols=(rows[0]||[]).map(x=>x.trim()),codeIndex=cols.indexOf('ZIP code'),showIndex=cols.indexOf('Show in locator');
 const needed=[...new Set(rows.slice(1).filter(r=>String(r[showIndex]||'').trim().toLowerCase()==='yes').map(r=>core.normalizePostal(r[codeIndex])).filter(Boolean))];
 await Promise.all(needed.map(loadPostal));const validated=core.validate(rows,points);
 if(validated.issues.length)throw Error('Listing validation failed.');return validated;
}
async function refresh(){if(localPreview)return;const validated=await feed.refresh();listings=validated.listings;issues=validated.issues;loadedAt=Date.now();if(notice)notice.textContent='';}
function el(tag,text){const n=document.createElement(tag);if(text)n.textContent=text;return n;}
function link(label,href){const a=el('a',label);a.href=href;return a;}
async function run(event){if(event)event.preventDefault();results.replaceChildren();const zip=country==='CA'?core.normalizePostal(input.value):core.normalizeZip(input.value);if(!zip){status.textContent=country==='CA'?'Enter a Canadian postal code, such as K1A 0B1.':'Enter a five-digit U.S. ZIP code.';input.focus();return;}
 try{await ready;}catch{status.textContent='The locator could not load. Please reload this page to try again.';return;}
 if(country==='CA'){try{await loadPostal(zip);}catch{status.textContent='Search is temporarily unavailable. Please try again.';return;}}
 if(!points[zip]){status.textContent=country==='CA'?'Postal code not found. Try another nearby postal code.':'ZIP code not found. Try another nearby ZIP code.';return;}
 const button=form.querySelector('button');button.disabled=true;status.textContent='Searching…';
 try{if(!localPreview&&Date.now()-loadedAt>config.refreshSeconds*1000)await refresh();
 const service=form.elements.service.value;
 const nearby=kind=>core.search(listings.filter(x=>x.country===country),points[zip],kind);
 let matches=nearby(service);
 status.textContent=matches.length?`${matches.length} ${matches.length===1?'business':'businesses'} found in your area.`:service==='repair'?'No appliance repair businesses found in this area.':(country==='CA'?'No businesses listed in this area yet.':'No businesses found. Try another ZIP code.');
 
 if(service==='both'&&!matches.length){
  const vent=nearby('vent'),repair=nearby('repair');
  matches=vent.concat(repair);
  if(matches.length){
   const available=vent.length&&repair.length?'Separate businesses are listed below.':vent.length?'Only dryer vent services are listed.':'Only appliance repair is listed.';
   status.textContent='No business is listed for both services in your area. '+available;
  }else status.textContent='No businesses are listed for either service in your area.';
 }
 for(const item of matches){const card=el('article');card.className='locator-card';card.append(el('h2',item.name),el('p',item.vent&&item.repair?'Dryer Vent Services and Appliance Repair':item.repair?'Appliance Repair':'Dryer Vent Services'));const actions=el('div');actions.className='locator-actions';const phone=item.phone.replace(/[^+\d]/g,'');const call=link('Call '+item.phone,'tel:'+phone);call.className='locator-call';call.setAttribute('aria-label','Call '+item.name+' at '+item.phone);actions.append(call);if(item.website){const a=link('Visit website',item.website);a.target='_blank';a.rel='noopener';actions.append(a);}card.append(actions);results.append(card);}
 if(!matches.length&&service==='vent'){results.append(link('Read our guide to choosing a service provider','/dvsc-choosing-service-provider/'));}
 }catch{status.textContent='The locator could not refresh its listings. Please try again shortly.';}finally{button.disabled=false;}
}
form.addEventListener('submit',run);
form.addEventListener('change',e=>{
 if(e.target.name!=='service')return;
 const searched=results.childElementCount||status.textContent;
 results.replaceChildren();status.textContent='';
 if(searched&&input.value.trim())run();
});
ready=(async()=>{[points,config,prefixes]=await Promise.all([load('/locator/zip-points.json',true),load('/locator/config.json',true),load('/locator/canada/prefixes.json',true)]);
 const storage={getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)};
 feed=window.DVSCLocatorFeed.create({load,prepare,config,storage});await refresh();})();
try{await ready;status.textContent='';}catch{status.textContent='The locator could not load. Please reload this page to try again.';}
const file=document.getElementById('preview-csv');if(file)file.addEventListener('change',async()=>{const f=file.files[0];if(!f)return;try{if(f.size>5000000)throw Error('Use a CSV file smaller than 5 MB.');const validated=core.validate(core.parseCSV(await f.text()),points);listings=validated.listings;issues=validated.issues;localPreview=true;notice.textContent='Local file preview only. This file has not been uploaded or published.';document.getElementById('preview-issues').textContent=issues.length?issues.join('\n'):`${listings.length} visible listings loaded. No row errors.`;if(input.value)await run();}catch(e){document.getElementById('preview-issues').textContent=e.message;}});
})();
