import settings from './settings.mjs';
import {makeFlow} from './flow.mjs?v=resume1';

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
  const existing='Open your assessment, or claim after submitting if you passed.';
  const flow=makeFlow({settings,storage});
  const start=document.getElementById('start');
  const claim=document.getElementById('claim');
  const status=document.getElementById('status');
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
  const showQuiz=(url)=>{openQuiz.href=url;openQuiz.hidden=false;};
  window.addEventListener('pageshow',async()=>{
    setBusy(true);
    status.textContent='';
    try {
      const result=await flow.resume();
      if(result.state==='existing') showQuiz(result.url);
      else { openQuiz.hidden=true;openQuiz.removeAttribute('href'); }
    } finally { setBusy(false); }
  });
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
          showQuiz(result.url);
          if(quizTab&&!quizTab.closed){ quizTab.location.replace(result.url); }
          else { openQuiz.focus(); }
          status.textContent='Keep this tab open. Return here to claim after you pass.';
          return;
        }
        quizTab?.close();
        if(result.state==='existing'){
          showQuiz(result.url);
          openQuiz.focus();
          status.textContent=existing;
        } else {
          status.textContent=hold;
        }
      } catch { try { quizTab?.close(); } catch {} status.textContent=hold; }
      finally { setBusy(false); }
    });
  }
}
