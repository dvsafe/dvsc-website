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
  const claimCopy=document.getElementById('claim-title').nextElementSibling;
  claimCopy.textContent='After you pass, return to this tab and select Claim after submitting. Sign in to Google with your DVSC registered email address. You won’t need to enter it again.';
  const openQuiz=document.createElement('a');
  openQuiz.className='action';
  openQuiz.target='_blank';
  openQuiz.rel='noopener noreferrer';
  openQuiz.hidden=true;
  openQuiz.textContent='Open the Specialist test';
  start.insertAdjacentElement('afterend',openQuiz);
  document.getElementById('direct').hidden=true;
  document.getElementById('claim-flow').hidden=false;
  const setBusy=(busy)=>{start.disabled=busy;claim.disabled=busy;};
  window.addEventListener('pageshow',()=>{setBusy(false);status.textContent='';});
  for(const [button, method] of [[start,'start'],[claim,'claim']]) {
    button.addEventListener('click',async()=>{
      let quizTab=null;
      if(method==='start') {
        try { quizTab=window.open('about:blank','_blank'); if(quizTab) quizTab.opener=null; }
        catch { try { quizTab?.close(); } catch {} quizTab=null; }
      }
      setBusy(true);
      try {
        const result=await flow[method]();
        if(result.state==='ready') {
          if(method==='claim') { window.location.assign(result.url); return; }
          openQuiz.href=result.url;
          openQuiz.hidden=false;
          if(quizTab&&!quizTab.closed){ quizTab.location.replace(result.url); }
          else { openQuiz.focus(); }
          status.textContent='Keep this tab open. Return here to claim after you pass.';
          return;
        }
        quizTab?.close();
        status.textContent=result.state==='existing'?existing:hold;
      } catch { try { quizTab?.close(); } catch {} status.textContent=hold; }
      finally { setBusy(false); }
    });
  }
}
