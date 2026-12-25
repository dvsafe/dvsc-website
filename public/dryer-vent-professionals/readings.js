(() => {
  const panel = document.getElementById('compare-readings');
  const pairs = [...panel.querySelectorAll('.pro-pair')];
  const output = panel.querySelector('.pro-result');
  const format = new Intl.NumberFormat('en-US',{maximumFractionDigits:5});
  function update(){
    const lines=[];
    for(const row of pairs){
      const fields=[...row.querySelectorAll('input')];
      const raw=fields.map(f=>f.value.trim());
      const values=raw.map(s=>s.replace(/,/g,''));
      const valid=raw.map((s,i)=>!s || (/^(?:\d+(?:\.\d{0,5})?|\.\d{1,5}|[1-9]\d{0,2}(?:,\d{3})+(?:\.\d{0,5})?)$/.test(s) && /^(?:\d{1,7}(?:\.\d{0,5})?|\.\d{1,5})$/.test(values[i])));
      fields.forEach((f,i)=>f.setAttribute('aria-invalid',String(!valid[i])));
      const {name,unit}=row.dataset;
      if(!valid.every(Boolean)){lines.push(name+' needs positive numbers or zero, without units. Use a decimal point for fractions and commas only for thousands.');continue;}
      if(!values.every(Boolean))continue;
      const [a,b]=values.map(s=>Math.round(Number(s)*100000));
      const diff=Math.abs(b-a);
      const pct=a?100*diff/a:0;
      const fraction=pct<0.1?'less than 0.1%':format.format(Math.round(pct*10)/10)+'%';
      const result=!diff?'was unchanged':(b>a?'rose':'fell')+' by '+format.format(diff/100000)+' '+unit+(a?' ('+fraction+')':'');
      lines.push(name+' '+result+'.');
    }
    output.textContent=lines.join('\n');
  }
  panel.addEventListener('input',update);
  panel.querySelector('button').addEventListener('click',()=>{
    panel.querySelectorAll('input').forEach(f=>{f.value=''});
    update();
    panel.querySelector('input').focus();
  });
  panel.hidden=false;
  update();
})();
