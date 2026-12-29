const $=s=>document.querySelector(s);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let region='Central',selected='';
Object.entries(JURISDICTIONS).sort((a,b)=>a[1].name.localeCompare(b[1].name)).forEach(([k,v])=>$('#province-jump').add(new Option(v.name,k)));
Object.entries(CITIES).sort((a,b)=>a[1].name.localeCompare(b[1].name)).forEach(([id,c])=>$('#city-jump').add(new Option(c.name+' · '+c.province,id)));
function cityCards(k,cityId=''){
 const entries=Object.entries(CITIES).filter(([id,c])=>c.province===k).sort((a,b)=>a[1].name.localeCompare(b[1].name));
 const chosen=entries.find(([id,c])=>id===cityId);
 return entries.length?`<section class="city-section"><h3>City & regional offices</h3><p class="hint">Select the municipality where the property is located, if listed. Postal codes identify a province or territory, not a specific city office. Use the official provincial or territorial guidance above when the property’s municipality is not listed.</p><label for="local-city-jump">Choose a listed municipality</label><select id="local-city-jump"><option value="">Choose a city…</option>${entries.map(([id,c])=>`<option value="${esc(id)}"${id===cityId?' selected':''}>${esc(c.name)}</option>`).join('')}</select>${chosen?((([id,c])=>`<section class="city-card chosen" id="city-${esc(id)}" tabindex="-1"><h4>${esc(c.name)}</h4><p>${esc(c.note)}</p>${links([{url:c.url,label:c.label,type:'Official local authority'}])}${(c.additionalLinks||[]).length?links(c.additionalLinks):''}</section>`)(chosen)):''}</section>`:'';
}
function openCity(id,push=true,postal=null){
 const c=CITIES[id];if(!c)return;
 const next=new URLSearchParams({province:c.province,city:id});
 if(postal&&postal.key===c.province)next.set('postal',postal.code);
 if(push)history.pushState(null,'','#'+next);
 $('#postal-status').textContent='';$('#postal').removeAttribute('aria-invalid');
 if(postal&&postal.key===c.province){$('#postal').value=postal.code;reportPostal(postal);}else{$('#postal').value='';postal=null;}
 show(c.province,postal,false,id);$('#city-jump').value=id;
 const card=$('#city-'+id);card.focus({preventScroll:true});card.scrollIntoView({behavior:'instant',block:'start'});
}
function render(){
 $('#regions').innerHTML=Object.keys(REGIONS).map(r=>`<button type="button" data-region="${r}" aria-pressed="${r===region}">${r}</button>`).join('');
 $('#canada-map').innerHTML=`<svg viewBox="0 0 980 710" role="group" aria-label="Choose a Canadian province or territory"><g>${Object.entries(MAP_SHAPES).map(([k,p])=>`<path d="${p.d}" fill-rule="evenodd" class="province ${JURISDICTIONS[k].region===region?'active':''} ${selected===k?'selected':''}" data-province="${k}" tabindex="0" role="button" aria-label="${esc(JURISDICTIONS[k].name)}"><title>${esc(JURISDICTIONS[k].name)}</title></path>`).join('')}</g><g class="map-labels" aria-hidden="true">${Object.entries(MAP_SHAPES).filter(([k])=>!['NB','NS','PE'].includes(k)).map(([k,p])=>`<text x="${p.x}" y="${p.y}" class="${JURISDICTIONS[k].region===region?'light':''}">${k}</text>`).join('')}</g><g class="callouts">${['NB','NS','PE'].map((k,i)=>{let p=MAP_SHAPES[k],y=545+i*47;return `<line x1="${p.x}" y1="${p.y}" x2="888" y2="${y+18}"/><g role="button" tabindex="0" data-province="${k}" aria-label="${esc(JURISDICTIONS[k].name)}"><rect x="888" y="${y}" width="65" height="36" rx="6"/><text x="920" y="${y+23}">${k}</text></g>`}).join('')}</g></svg>`;
 $('#region-list').innerHTML=`<h3>${region}</h3><div class="location-buttons">${REGIONS[region].map(k=>`<button type="button" data-province="${k}">${esc(JURISDICTIONS[k].name)}</button>`).join('')}</div>`;
}
function links(list){return list.map(l=>`<a class="resource" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} <span aria-hidden="true">↗</span><small>${esc(l.type)}</small></a>`).join('');}
function show(k,postal=null,focus=true,cityId=''){if(!JURISDICTIONS[k])return;selected=k;const d=JURISDICTIONS[k];region=d.region;render();$('#province-jump').value=k;$('#city-jump').value='';
 $('#result').innerHTML=`<article><p class="eyebrow">${d.region.toUpperCase()} / OFFICIAL RESOURCES</p><h2>${esc(d.name)}</h2>${postal?`<p class="postal-result">Postal prefix ${esc(postal.prefix)} points to ${esc(d.name)}. This does not verify the full code or identify the enforcing office.</p>`:''}<span class="badge">Provincial / territorial code framework</span><h3>${esc(d.edition)}</h3><p>${esc(d.note)}</p><h3>Open the code resources</h3><p class="hint">External sources open in a new tab. Read the code with current amendments and effective-date notices.</p>${links(d.links)}<section class="dryer-guide"><h3>Find the dryer-exhaust provisions</h3><p>${esc(d.guidance||'Search the adopted code for “laundry-drying equipment” or “clothes dryer”. Start with the applicable Part 9 or Part 6 provisions and the jurisdiction’s amendments. Do not apply a newer national edition merely because it is available online.')}</p><p class="hint">For gas dryers, also confirm applicable gas-installation requirements. This directory does not specify a universal duct length or installation method.</p></section>${d.extra?`<p class="notice">${esc(d.extra)}</p>`:''}<h3>Confirm the responsible office</h3><p>${esc(d.authority)}</p>${links(d.localLinks||[])}${cityCards(k,cityId)}<p class="meta">Use the property address, building type and work dates to confirm applicability. <a href="#coverage">About coverage and postal routing</a></p><button type="button" class="secondary" id="back-map">Back to the map</button></article>`;
 if(focus){$('#result').focus({preventScroll:true});$('#result').scrollIntoView({behavior:'instant',block:'start'});}
}
function openProvince(k){$('#postal').value='';$('#postal-status').textContent='';$('#postal').removeAttribute('aria-invalid');history.pushState(null,'','#province='+k);show(k);}
function reportPostal(r){$('#postal-status').textContent=`Showing ${JURISDICTIONS[r.key].name} resources based on postal prefix ${r.prefix}.`;}
function route(){
 if(['#coverage','#directory','#top'].includes(location.hash))return;
 $('#postal-status').textContent='';$('#postal').removeAttribute('aria-invalid');
 const h=new URLSearchParams(location.hash.slice(1));let k=h.get('province'),city=h.get('city');const p=resolvePostal(h.get('postal')||'');
 // A valid postal province takes precedence over a conflicting shared URL.
 if(p.status==='found'&&p.key!==k){k=p.key;city=null;history.replaceState(null,'','#province='+k+'&postal='+encodeURIComponent(p.code));}
 const postal=p.status==='found'&&p.key===k?p:null;
 if(CITIES[city]&&CITIES[city].province===k){openCity(city,false,postal);return;}
 if(JURISDICTIONS[k]){show(k,postal);if(postal){$('#postal').value=postal.code;reportPostal(postal);}else{$('#postal').value='';}}
 else{selected='';$('#result').innerHTML='';$('#province-jump').value='';$('#city-jump').value='';$('#postal').value='';if(REGIONS[h.get('region')])region=h.get('region');render();}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-province],[data-region],#back-map');if(!b)return;if(b.dataset.province)openProvince(b.dataset.province);else if(b.dataset.region){region=b.dataset.region;selected='';$('#result').innerHTML='';$('#province-jump').value='';$('#city-jump').value='';$('#postal').value='';$('#postal-status').textContent='';history.pushState(null,'','#region='+region);render();}else{$('#directory').scrollIntoView({behavior:'instant'});$('#province-jump').focus({preventScroll:true});}});
document.addEventListener('keydown',e=>{const b=e.target.closest('svg [data-province]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openProvince(b.dataset.province);}});
$('#city-jump').addEventListener('change',e=>{if(e.target.value)openCity(e.target.value);});
document.addEventListener('change',e=>{
 if(e.target.id!=='local-city-jump')return;
 const h=new URLSearchParams(location.hash.slice(1)),p=resolvePostal(h.get('postal')||'');
 const postal=p.status==='found'&&p.key===selected?p:null;
 if(e.target.value)openCity(e.target.value,true,postal);
 else{h.delete('city');history.replaceState(null,'','#'+h);show(selected,postal,false);}
});
$('#province-jump').addEventListener('change',e=>{if(e.target.value)openProvince(e.target.value);});
$('#postal-search').addEventListener('submit',e=>{e.preventDefault();let r=resolvePostal($('#postal').value);$('#postal').removeAttribute('aria-invalid');if(r.status!=='found'){selected='';$('#result').innerHTML='';$('#province-jump').value='';$('#city-jump').value='';history.replaceState(null,'','#region='+region);render();$('#postal').setAttribute('aria-invalid','true');$('#postal-status').textContent=r.status==='invalid'?'Enter a Canadian postal code such as K1A 0B1, or its first three characters, K1A.':'This northern postal prefix is not recognized. Please choose the territory on the map.';return;}history.pushState(null,'',`#province=${r.key}&postal=${encodeURIComponent(r.code)}`);show(r.key,r);reportPostal(r);});
window.addEventListener('hashchange',route);route();
