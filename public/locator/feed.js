(function(root){
'use strict';
// Public listings only. Google remains authoritative whenever a valid feed is available.
function create({load,prepare,config,storage,now=Date.now}){
 const key='dvsc-locator-last-good-v1:'+config.csvUrl;let current=null,inflight=null;
 async function attempt(text){if(typeof text!=='string'||text.length>5000000)throw Error('Invalid listing file size.');return prepare(text);}
 async function refresh(){
  if(inflight)return inflight;
  inflight=(async()=>{
   try{
    const csv=await load(config.csvUrl||config.snapshot,false,5000);const data=await attempt(csv);
    current={...data,source:'live',savedAt:now()};
    if(config.csvUrl)try{storage.setItem(key,JSON.stringify({csv,savedAt:current.savedAt}));}catch{}
    return current;
   }catch(liveError){
    if(current)return {...current,source:'saved'};
    try{const cached=JSON.parse(storage.getItem(key));if(cached&&Number.isFinite(cached.savedAt)&&cached.savedAt<=now()+60000){const data=await attempt(cached.csv);current={...data,source:'saved',savedAt:cached.savedAt};return current;}}catch{}
    try{const data=await attempt(await load(config.snapshot));current={...data,source:'snapshot',savedAt:config.snapshotUpdatedAt||null};return current;}catch{throw liveError;}
   }
  })();
  try{return await inflight;}finally{inflight=null;}
 }
 return {refresh};
}
root.DVSCLocatorFeed={create};if(typeof module!=='undefined')module.exports=root.DVSCLocatorFeed;
})(typeof window==='undefined'?globalThis:window);
