const $=s=>document.querySelector(s);let active='Northeast',selected='',zipContext=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
Object.entries(STATES).sort((a,b)=>a[1].name.localeCompare(b[1].name)).forEach(([k,s])=>$('#state-jump').add(new Option(s.name,k)));
function render(){
 $('#regions').innerHTML=Object.keys(REGIONS).map(r=>`<button type="button" data-region="${r}" aria-pressed="${r===active}">${r}</button>`).join('');
 $('#tile-map').innerHTML=`<svg viewBox="-65 0 1040 635" role="group" aria-label="Choose a state on the United States map"><g>${Object.entries(MAP_SHAPES).map(([k,g])=>`<path d="${g.d}" class="state-shape ${STATES[k].links.length?'available':''} ${STATES[k].region===active?'in-region':''} ${k===selected?'selected':''}" data-state="${k}" tabindex="0" role="button" aria-label="${STATES[k].name}${STATES[k].links.length?', official resources added':', research pending'}"><title>${STATES[k].name}</title></path>`).join('')}</g><g class="map-labels" aria-hidden="true">${Object.entries(MAP_SHAPES).filter(([k])=>!['DC','RI','DE','CT','MA','NJ','MD'].includes(k)).map(([k,g])=>`<text x="${g.x}" y="${g.y}" class="${STATES[k].region===active?'label-active':''}">${k}</text>`).join('')}</g><g class="map-callouts">${['MA','RI','CT','NJ','DE','MD','DC'].map((k,i)=>{const g=MAP_SHAPES[k],y=190+i*39;return `<line x1="${g.x}" y1="${g.y}" x2="918" y2="${y+13}"/><g data-state="${k}" tabindex="0" role="button" aria-label="${STATES[k].name}"><rect x="918" y="${y}" width="52" height="28" rx="5" class="${STATES[k].region===active?'callout-active':''}"/><text x="944" y="${y+15}">${k}</text></g>`}).join('')}</g></svg>`;

 const keys=REGIONS[active].split(' '),n=keys.filter(k=>STATES[k].links.length).length;
 $('#region-panel').innerHTML=`<div class="region-heading"><h2>${active}</h2><p class="meta">${n} of ${keys.length} ${active==='Mid-Atlantic'?'jurisdictions':'states'} with resources</p></div><div class="state-list">${keys.sort((a,b)=>STATES[a].name.localeCompare(STATES[b].name)).map(k=>`<button data-state="${k}" type="button">${STATES[k].name}${!STATES[k].links.length?'<small>Research pending</small>':''}</button>`).join('')}</div>`;
}
function showState(k,focus=true){if(!STATES[k])return;selected=k;const s=STATES[k];active=s.region;render();$('#state-jump').value=k;
 $('#state-panel').innerHTML=`<article class="state-detail"><p class="eyebrow">${s.region.toUpperCase()} / STATE RESOURCES</p><h2>${s.name}</h2>${s.links.length?`<span class="badge">State code framework</span><h3>${esc(s.edition)}</h3><p>${esc(s.note)}</p><h3>Open the official code resources</h3><p class="hint">External sources open in a new tab.</p>${resourceLinks(s.links)}<p class="meta">Links may lead to official indexes, adoption rules or amendment pages. Read adopted codes together with their amendments. Project date, building type and local authority determine applicability.</p>${dryerResources(k)}${localMarkup(k)}${libraryMarkup(k)}`:'<span class="badge similar">Research pending</span><p>Official residential and mechanical code links for this state are being researched. This entry will be added as the directory grows.</p><p class="meta">No code edition or requirement is implied by this placeholder.</p>'}</article>`;
 const county=new URLSearchParams(location.hash.slice(1)).get('local');if(county)showLocal(k,county,false);
 if(focus){$('#state-panel').focus({preventScroll:true});$('#state-panel').scrollIntoView({behavior:'instant',block:'start'});}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-state],[data-region]');if(!b)return;if(b.dataset.state){openState(b.dataset.state)}else{active=b.dataset.region;selected='';zipContext=null;$('#zip-status').textContent='';$('#state-panel').innerHTML='';$('#state-jump').value='';history.replaceState(null,'','#region='+encodeURIComponent(active));render();}});
$('#state-jump').addEventListener('change',e=>{if(e.target.value)openState(e.target.value)});
function route(){if(['#directory','#coverage-note','#top'].includes(location.hash))return;const h=new URLSearchParams(location.hash.slice(1));if(STATES[h.get('state')])showState(h.get('state'));else{if(REGIONS[h.get('region')])active=h.get('region');selected='';$('#state-panel').innerHTML='';$('#state-jump').value='';render();}}
window.addEventListener('hashchange',route);route();


function showZipContext(suggestLocal=true){
 if(!zipContext)return;
 const s=STATES[zipContext.state];
 const panel=document.querySelector('#state-panel .state-detail');
 if(!panel)return;
 panel.querySelector('.zip-result')?.remove();
 const note=document.createElement('p');note.className='zip-result';
 note.textContent=`ZIP ${zipContext.zip} · ${zipContext.place}. Showing ${s.name} resources. ZIP matches identify postal states, not enforcing authorities. Use the local resources below where available.`;
 const matches=matchPostalMunicipalities(zipContext.state,zipContext.records,LOCAL_DATA);
 if(matches.length){
  note.append(document.createTextNode(' Confirm the property’s municipality before using a postal-name match: '));
  for(const town of matches){
   const button=document.createElement('button');button.type='button';button.className='secondary zip-choice';button.dataset.localEntry=town.id;button.textContent='View '+town.name+' resources';note.append(button);
  }
  // An explicit local selection in the URL always wins; only a unique postal
  // match is suggested by default and it can be cleared or changed by the user.
  if(suggestLocal&&matches.length===1&&!new URLSearchParams(location.hash.slice(1)).has('local'))showLocal(zipContext.state,matches[0].id,false);
 }else if((LOCAL_DATA[zipContext.state]?.municipalities||[]).length||(LOCAL_DATA[zipContext.state]?.counties||[]).length){
  note.append(document.createTextNode(' No listed municipality matches this postal name; use the official directory or select the confirmed county or town below.'));
  panel.querySelector('#local-section .source-details')?.setAttribute('open','');
 }
 panel.querySelector('h2').after(note);
}
function openPostalState(zip,state,records){
 const places=[...new Set(records.filter(r=>r[0]===state).map(r=>r[1]))].join(' / ');
 zipContext={zip,state,place:places,records};
 history.pushState(null,'',`#state=${state}&zip=${zip}`);
 showState(state);showZipContext();
 $('#zip-status').textContent=`ZIP ${zip} opens ${STATES[state].name}.`;
}
$('#zip-search').addEventListener('submit',e=>{
 e.preventDefault();const result=resolveZip($('#zip').value,ZIP_DATA);const status=$('#zip-status');status.textContent='';$('#zip').removeAttribute('aria-invalid');
 if(result.status==='invalid'){clearLookupResult();$('#zip').setAttribute('aria-invalid','true');status.textContent='Enter a five-digit ZIP Code, such as 20036. ZIP+4 is also accepted.';return;}
 if(result.status==='missing'){clearLookupResult();status.textContent='This ZIP Code was not found in our postal reference. You can still choose your state below.';return;}
 const supported=result.states.filter(s=>STATES[s]);
 if(!supported.length){clearLookupResult();status.textContent='This postal location is outside the current 50-state and Washington, DC directory. Please use an official local code resource.';return;}
 if(result.states.length>1){clearLookupResult();status.textContent='This ZIP has more than one postal-state match. Choose the state where the property is located: ';for(const state of supported){const b=document.createElement('button');b.type='button';b.className='secondary zip-choice';b.textContent=STATES[state].name;b.onclick=()=>openPostalState(result.zip,state,result.records);status.append(b);}return;}
 openPostalState(result.zip,supported[0],result.records);
});
function restorePostalContext(){
 if(['#directory','#coverage-note','#top'].includes(location.hash))return;
 const p=new URLSearchParams(location.hash.slice(1));let state=p.get('state');
 const r=resolveZip(p.get('zip')||'',ZIP_DATA);
 if(r.status==='found'&&!r.states.includes(state)){
  const supported=r.states.filter(k=>STATES[k]);
  if(supported.length===1){
   state=supported[0];history.replaceState(null,'',`#state=${state}&zip=${r.zip}`);showState(state);
  }else{
   clearLookupResult();$('#zip-status').textContent=supported.length?'Choose the property’s state using the ZIP search.':'This postal location is outside the current directory.';return;
  }
 }
 if(r.status==='found'&&r.states.includes(state)&&STATES[state]){
  zipContext={zip:r.zip,state,place:[...new Set(r.records.filter(x=>x[0]===state).map(x=>x[1]))].join(' / '),records:r.records};
  $('#zip').value=r.zip;showZipContext();$('#zip-status').textContent=`ZIP ${r.zip} opens ${STATES[state].name}.`;
 }else{
  zipContext=null;$('#zip').value='';$('#zip-status').textContent='';
  if(p.has('zip')){p.delete('zip');history.replaceState(null,'','#'+p);}
 }
}
window.addEventListener('hashchange',restorePostalContext);restorePostalContext();

document.addEventListener('keydown',e=>{const b=e.target.closest('svg [data-state]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openState(b.dataset.state);}});

function openState(k){zipContext=null;$('#zip').value='';$('#zip-status').textContent='';if(location.hash!=='#state='+k)history.pushState(null,'','#state='+k);showState(k);}

function sourceType(l){
 if(l.type)return l.type;
 const host=new URL(l.url).hostname;
 if(/(^|\.)iccsafe\.org$/.test(host))return 'Code publisher · ICC';
 if(/(^|\.)up\.codes$/.test(host))return 'Independent code library · UpCodes';
 if(/(^|\.)(municode\.com|ecode360\.com|amlegal\.com)$/.test(host))return 'Municipal code publisher';
 if(/\.gov$|\.us$/.test(host))return /department|building official|inspection/i.test(l.label)?'Official agency / department':'Government source';
 return 'Source reference';
}
function resourceLinks(links){return links.map(l=>`<a class="resource-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><span class="resource-copy">${esc(l.label)}<small>${esc(sourceType(l))}</small>${l.note?`<small class="resource-description">${esc(l.note)}</small>`:''}</span><svg class="external-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg></a>`).join('');}
function dryerResources(k){const t=TARGETED_RESOURCES[k];return `<section class="dryer-guide" aria-label="Find clothes-dryer exhaust provisions"><h3>Find the dryer-exhaust provisions</h3><p>In the applicable code book, search for <strong>“clothes dryer exhaust”</strong>. Common I-Code starting points are <strong>IRC M1502</strong> and <strong>IMC 504</strong>. Titles and numbering can differ in other code families and local editions.</p><p class="hint">Use the adopted edition and amendments above. For gas dryers, also confirm applicable fuel-gas requirements. These section references do not determine which code applies to your property.</p>${t?`<h4>Targeted resources for ${esc(STATES[k].name)}</h4><p>${esc(t.note)}</p>${resourceLinks(t.links)}<p class="meta">Review covers the linked destination and its stated scope, not every provision or local amendment.</p>`:''}</section>`;}
function libraryMarkup(k){const links=CODE_LIBRARIES.map(l=>({...l}));if(['MA','NY'].includes(k))links[4].url='https://codelibrary.amlegal.com/regions/'+k.toLowerCase();return `<details class="source-details library-resources"><summary>More places to find codes & local amendments</summary><p>Looking beyond the ${esc(STATES[k].name)} sources above? These five libraries and lookup tools can help. Select your state and municipality on the linked site; coverage varies.</p>${resourceLinks(links)}<p class="meta">These are external referrals, not an integrated search or a claim that each library covers your location. Publisher content remains on its own website; access conditions may vary. Inclusion does not imply affiliation or endorsement.</p></details>`;}
function localMarkup(k){
 const d=LOCAL_DATA[k];if(!d)return '<p class="scope">Local authority resources have not yet been added for this state. State code resources are available below.</p>';
 const entries=d.counties.length?d.counties:(d.municipalities||[]);
 const kind=d.counties.length?'listed county or county-level area':'listed municipality';
 const towns=d.counties.length&&(d.municipalities||[]).length?`<label for="municipality-jump">Or go directly to a listed municipality</label><select id="municipality-jump"><option value="">Choose a listed city or town…</option>${d.municipalities.map(e=>`<option value="${esc(e.id)}">${esc(e.name)}</option>`).join('')}</select><p class="hint">${d.municipalities.length} municipal entries. Entries distinguish reviewed offices from directory referrals.</p>`:'';
 return `<section class="local-section" id="local-section" aria-label="Local authority resources"><p class="eyebrow">NEXT / FIND THE LOCAL AUTHORITY</p><h3>County & municipal resources</h3><span class="badge">${esc(d.coverageLabel)}</span><p>${esc(d.summary)}</p>${entries.length?`<label for="local-jump">Choose a ${kind}</label><select id="local-jump" data-local-state="${k}"><option value="">Choose an area…</option>${entries.map(e=>`<option value="${esc(e.id)}">${esc(e.name)}</option>`).join('')}</select>${towns}<div id="local-result" tabindex="-1" aria-live="polite"></div><details class="source-details"><summary>Statewide directories & guidance</summary>${resourceLinks(d.sources)}</details>`:resourceLinks(d.sources)}<p class="meta">${esc(d.publicLimit||'These are starting points for confirming authority. Municipal boundaries, project type and special jurisdictions can change which office is responsible.')}</p></section>`;
}
function showLocal(k,id,focus=true){
 const d=LOCAL_DATA[k];if(!d)return;const e=[...d.counties,...(d.municipalities||[])].find(e=>e.id===id);if(!e||!$('#local-result'))return;
 const isTown=(d.municipalities||[]).includes(e);const countyName=x=>String(x).toLowerCase().replace(/ county$/,'');const belongs=(town,county)=>(town.counties||[town.county]).filter(Boolean).some(n=>countyName(n)===countyName(county.name));
 const parents=isTown?d.counties.filter(c=>belongs(e,c)):[];const parent=parents.length===1?parents[0]:parents.find(c=>c.id===$('#local-jump').value);$('#local-jump').value=isTown?(parent?.id||(!d.counties.length?id:'')):id;if($('#municipality-jump')){const selectedCounty=isTown?parent:e;const choices=selectedCounty?(d.municipalities||[]).filter(t=>belongs(t,selectedCounty)):(d.municipalities||[]);$('#municipality-jump').innerHTML='<option value="">Choose a listed city or town…</option>'+choices.map(t=>`<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('');$('#municipality-jump').value=isTown?id:'';$('label[for=municipality-jump]').textContent=selectedCounty?'Municipalities in '+selectedCounty.name:'Or go directly to a listed municipality';}
 const children=isTown?[]:(d.municipalities||[]).filter(t=>belongs(t,e));
 $('#local-result').innerHTML=`<div class="local-result-card"><h4>${esc(e.name)}</h4>${e.notice?`<p class="scope unresolved"><strong>Confirm before relying on an edition:</strong> ${esc(e.notice)}</p>`:''}${isTown?`<span class="badge route-badge">${e.routeLevel==='directory'?'Official directory referral':'Office resources reviewed'}</span>`:''}<p>${esc(e.summary)}</p>${children.length?`<h5>Municipal resources in this county</h5>${children.length>12?`<details><summary>Browse ${children.length} municipal entries</summary>`:''}<div class="state-list">${children.map(t=>`<button type="button" data-local-entry="${esc(t.id)}">${esc(t.name)}</button>`).join('')}</div>${children.length>12?'</details>':''}<p class="hint">Other municipalities: use the official county or town directory below.</p>`:''}${resourceLinks(e.links)}${e.exceptions?.length?`<details><summary>Jurisdiction notes</summary><ul>${e.exceptions.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`:''}</div>`;
 if(focus){$('#local-result').focus({preventScroll:true});$('#local-result').scrollIntoView({behavior:'instant',block:'nearest'});}
}
function navigateLocal(id){const p=new URLSearchParams(location.hash.slice(1));if(id)p.set('local',id);else p.delete('local');history.replaceState(null,'','#'+p);if(id)showLocal(selected,id);else{showState(selected,false);showZipContext(false);}}
document.addEventListener('change',e=>{if(['local-jump','municipality-jump'].includes(e.target.id))navigateLocal(e.target.value);});
document.addEventListener('click',e=>{const b=e.target.closest('[data-local-entry]');if(b)navigateLocal(b.dataset.localEntry);});
const routeCount=Object.keys(LOCAL_DATA).length;
$('#local-shortcuts').innerHTML=`<div class="coverage-strip"><span><strong>50 states + DC</strong> State code resources</span><span><strong>${routeCount===51?'Nationwide':routeCount+' jurisdictions'}</strong> Local office guidance & directories</span><span><strong>Coverage explained</strong> <a href="#coverage-note">What has been checked?</a></span></div>`;


function clearLookupResult(){zipContext=null;selected='';$('#state-panel').innerHTML='';$('#state-jump').value='';history.replaceState(null,'','#region='+encodeURIComponent(active));render();}

// Include the selected state's source and jurisdiction notes when printing.
let printDetails=[];
window.addEventListener('beforeprint',()=>{printDetails=[...document.querySelectorAll('#state-panel details:not([open])')];printDetails.forEach(e=>e.open=true);});
window.addEventListener('afterprint',()=>{printDetails.forEach(e=>e.open=false);printDetails=[];});
