(()=>{const input=document.querySelector('#directory-query'),clear=document.querySelector('#directory-clear');if(!input)return;const items=[...document.querySelectorAll('[data-directory-item]')],groups=[...document.querySelectorAll('.directory-group')],count=document.querySelector('#directory-count'),empty=document.querySelector('#directory-empty');const normalize=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\bbackpressure\b/g,'back pressure').replace(/[^a-z0-9]+/g,' ').trim();const text=items.map(x=>normalize(x.textContent+' '+(x.dataset.searchKeywords||'')));function filter(){const terms=normalize(input.value).split(' ').filter(Boolean);let shown=0;items.forEach((x,i)=>{x.hidden=!terms.every(t=>text[i].includes(t));if(!x.hidden)shown++;});groups.forEach(g=>{g.hidden=![...g.querySelectorAll('[data-directory-item]')].some(x=>!x.hidden);});count.textContent=shown+' of '+items.length+' '+count.dataset.unit;empty.hidden=shown!==0;}input.addEventListener('input',filter);function search(){filter();input.blur();}clear.addEventListener('click',search);input.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();search();}});filter();
/* Use the same full-page content as the main website search. */
if(count.dataset.unit==='pages'){
 const key=url=>new URL(url,location.href).pathname.replace(/\/index\.html$/,'').replace(/\.html$/,'').replace(/\/$/,'');
 function includePageContent(){
  const records=new Map((window.DVSC_SEARCH_INDEX||[]).map(row=>[key(row.url),row]));
  items.forEach((item,i)=>{const link=item.querySelector('a[href]');const row=link&&records.get(key(link.href));if(row)text[i]+=' '+normalize([row.title,row.text,row.keywords].join(' '));});
  filter();
 }
 if(window.DVSC_SEARCH_INDEX)includePageContent();
 else{const script=document.createElement('script');script.src='/shared/search-index.js';script.onload=includePageContent;script.onerror=()=>{empty.textContent='Full-page search could not load. Please refresh and try again.';empty.hidden=false;};document.head.appendChild(script);}
}
})();