import settings from './settings.mjs';
import {makeFlow} from './flow.mjs';

let storage;
try {
  storage=window.sessionStorage;
  const probe='dvsc-specialist-session-probe';
  storage.setItem(probe,'1');
  if(storage.getItem(probe)!=='1') storage=null;
  else storage.removeItem(probe);
} catch { storage=null; }
if(settings.featureEnabled===true && storage && globalThis.crypto?.subtle) {
  const hold='This step is unavailable in this tab. If you already submitted, keep your score and contact DVSC for assistance. Do not share your reference with anyone.';
  const existing='This tab already has an assessment in progress. If you already submitted and passed, continue to Claim after submitting.';
  const flow=makeFlow({settings,storage});
  const start=document.getElementById('start');
  const claim=document.getElementById('claim');
  const status=document.getElementById('status');
  document.getElementById('direct').hidden=true;
  document.getElementById('claim-flow').hidden=false;
  const setBusy=(busy)=>{start.disabled=busy;claim.disabled=busy;};
  window.addEventListener('pageshow',()=>{setBusy(false);status.textContent='';});
  for(const [button, method] of [[start,'start'],[claim,'claim']]) {
    button.addEventListener('click',async()=>{
      setBusy(true);
      try {
        const result=await flow[method]();
        if(result.state==='ready') {
          window.location.assign(result.url);
          return;
        }
        status.textContent=result.state==='existing'?existing:hold;
      } catch { status.textContent=hold; }
      finally { setBusy(false); }
    });
  }
}
