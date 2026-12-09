(function(root){
const stop=new Set(['a','an','the','and','or','of','for','to','in','on','how','what','is','do','does','with','about']);
function normalize(value){return value.toLowerCase().replace(/\bfire[\s-]*fighters?\b|\bfire\s+officers?\b/g,'firefighter').replace(/\bbackpressure\b/g,'back pressure').replace(/\bcodes\b/g,'code').replace(/\bvents\b/g,'vent').replace(/\bfilters\b/g,'filter').replace(/\bzero\b/g,'0').replace(/\bdevelopment\b|\bdeveloped\b|\bdeveloping\b/g,'develop').replace(/\bcleaning\b|\bcleaned\b/g,'clean').replace(/\bterminations\b/g,'termination').replace(/[^a-z0-9]+/g,' ').trim();}
// Curated whole-query matches for terms that otherwise miss the relevant resource.
const transitionDuct=['/dvsc-transition-duct/'];
const dryerFasteners=['/residential-dryer-exhaust-duct-fasteners/'];
const wallCover=['/dvsc-sidewall-termination-covers/'];
const locator=['/find-a-professional.html','/find-a-professional-canada.html'];
const commonQueries=new Map([
  ['dryer hose',transitionDuct],
  ['dryer vent screws',dryerFasteners],
  ['dryer duct screws',dryerFasteners],
  ['screws in dryer vent',dryerFasteners],
  ['flexible dryer hose',transitionDuct],
  ['outside dryer vent cap',wallCover],
  ['exterior dryer vent cap',wallCover],
  ['dryer vent cleaning near me',locator],
  ['vent cleaner near me',locator],
].map(([query,urls])=>[normalize(query),urls]));
function search(records,query){
  const urls=commonQueries.get(normalize(query));
  if(urls){
    const matches=urls.map(url=>records.find(row=>row.url===url));
    if(matches.every(Boolean))return matches.map(row=>({...row,score:0}));
  }
  return searchIndex(records,query);
}
function searchIndex(records,query){const terms=[...new Set(normalize(query).split(' ').filter(t=>t&&!stop.has(t)))];if(!terms.length)return[];return records.map(row=>{const title=normalize(row.title),keywords=normalize(row.keywords),body=normalize(row.text);if(!terms.every(t=>(title+' '+keywords+' '+body).split(' ').some(w=>w===t||(t.length>=4&&w.startsWith(t)))))return null;let score=terms.reduce((n,t)=>n+(title.includes(t)?12:0)+(keywords.includes(t)?7:0)+(body.includes(t)?1:0),0);if(title.includes(normalize(query)))score+=25;return{...row,score};}).filter(Boolean).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title));}
root.DVSCSearch={search,normalize};if(typeof module!=='undefined')module.exports=root.DVSCSearch;
})(typeof window!=='undefined'?window:globalThis);
