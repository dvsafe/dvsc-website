import {startSpecialistAttempt,resumeSpecialistAttempt,openSpecialistClaim} from '../assessment-claim-browser.mjs?v=resume1';

export const STORAGE_KEY = 'dvsc-specialist-local-attempt-v1';
export const TTL_MS = 8 * 60 * 60 * 1000;
const HOLD = Object.freeze({state:'hold'});
export function makeFlow({settings, storage, crypto, now=Date.now}) {
  function load() {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return null;
    let item;
    try { item=JSON.parse(raw); } catch {}
    const time=now();
    if (!item || typeof item.secret!=='string' || !Number.isFinite(item.expires) ||
        item.expires<=time || item.expires>time+TTL_MS) {
      storage.removeItem(STORAGE_KEY);
      return null;
    }
    return item;
  }
  async function resume(item) {
    if(!item) return HOLD;
    const result=await resumeSpecialistAttempt(settings,item.secret,crypto);
    return result.state==='ready'?{state:'existing',url:result.assessmentURL}:HOLD;
  }
  return {
    async resume() {
      if(settings?.featureEnabled!==true || !storage) return HOLD;
      try { return await resume(load()); } catch { return HOLD; }
    },
    async start() {
      if(settings?.featureEnabled!==true) return HOLD;
      try {
        if (!storage) return HOLD;
        const item=load();
        if (item) return await resume(item);
        const result=await startSpecialistAttempt(settings,crypto);
        if(result.state!=='ready') return HOLD;
        const raw=JSON.stringify({secret:result.secret, expires:now()+TTL_MS});
        storage.setItem(STORAGE_KEY,raw);
        if (storage.getItem(STORAGE_KEY)!==raw) return HOLD;
        return {state:'ready',url:result.assessmentURL};
      } catch { return HOLD; }
    },
    async claim() {
      if(settings?.featureEnabled!==true) return HOLD;
      try {
        const item=load();
        if(!item) return HOLD;
        const result=await openSpecialistClaim(settings,item.secret,crypto);
        if(result.state!=='ready') return HOLD;
        return {state:'ready',url:result.claimURL};
      } catch { return HOLD; }
    }
  };
}
