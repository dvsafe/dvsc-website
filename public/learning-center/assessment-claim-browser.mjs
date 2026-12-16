// No third email field, external script, fetch, analytics, or cookie.
// This model builds only prefill URLs for two verified Google Forms destinations.
const marker='dvsc-specialist-claim-receipt-v2';
const validId=/^\d{4,12}$/;
const secretPattern=/^[A-Za-z0-9_-]{42}[AEIMQUYcgkosw048]$/;
const STOP=Object.freeze({state:'unavailable'});
function formURL(input){
 try{
  const u=new URL(input);
  if(u.origin==='https://docs.google.com'&&!u.username&&!u.password&&!u.hash&&!u.search&&
     /^\/forms\/d\/e\/[a-zA-Z0-9_-]+\/viewform$/.test(u.pathname))return u;
 }catch{}
 return null;
}
const b64url=arr=>btoa(String.fromCharCode(...arr)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const derivedToken=async(secret,crypto)=>b64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(['dvsc-specialist-local-seed-v2',secret])))));
const hex=buf=>Array.from(new Uint8Array(buf),x=>x.toString(16).padStart(2,'0')).join('');
const query=(u,entry,v)=>{const url=new URL(u);url.searchParams.set('usp','pp_url');url.searchParams.set('entry.'+entry,v);return url.href;};
export async function startSpecialistAttempt(settings,crypto=globalThis.crypto){
 const quiz=formURL(settings?.quiz), claim=formURL(settings?.claim);
 if(settings?.featureEnabled!==true||!quiz||!claim||quiz.href===claim.href||
    !validId.test(settings?.quizEntry)||!validId.test(settings?.claimEntry)||!crypto?.getRandomValues||!crypto?.subtle)return STOP;
 const arr=crypto.getRandomValues(new Uint8Array(32));
 const secret=b64url(arr);
 if(!secretPattern.test(secret))return STOP;
 const result=await resumeSpecialistAttempt(settings,secret,crypto);
 if(result.state!=='ready') return STOP;
 // Keep the secret local. The quiz receives only its derived digest.
 return {...result,secret,twoLinksShareNoCredential:true};
}
export async function resumeSpecialistAttempt(settings,secret,crypto=globalThis.crypto){
 const quiz=formURL(settings?.quiz);
 const claim=formURL(settings?.claim);
 if(settings?.featureEnabled!==true||!quiz||!claim||quiz.href===claim.href||
    !validId.test(settings?.quizEntry)||!validId.test(settings?.claimEntry)||!secretPattern.test(secret||'')||!crypto?.subtle)return STOP;
 const tok=await derivedToken(secret,crypto);
 const digest=hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([marker,tok]))));
 return {state:'ready',assessmentURL:query(quiz,settings.quizEntry,digest)};
}
export async function openSpecialistClaim(settings,secret,crypto=globalThis.crypto){
 const claim=formURL(settings?.claim);
 if(settings?.featureEnabled!==true||!claim||!validId.test(settings?.claimEntry)||!secretPattern.test(secret||'')||!crypto?.subtle)return STOP;
 return {state:'ready',claimURL:query(claim,settings.claimEntry,await derivedToken(secret,crypto))};
}
export {marker};
