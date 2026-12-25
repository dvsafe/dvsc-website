(function(){
  function showFindings(){
    if(location.hash !== '#findings') return;
    const findings = document.getElementById('findings');
    findings.open = true;
    findings.scrollIntoView({block:'start',behavior:'instant'});
  }
  window.addEventListener('hashchange',showFindings);
  window.addEventListener('load',showFindings,{once:true});
  showFindings();
})();
