'use strict';
const $=id=>document.getElementById(id), num=x=>x.toLocaleString('en-US',{maximumFractionDigits:2}),pct=(n,m)=>num(Math.round(n*1000/m)/10)+'%',fmt=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const all=recordSet.map((r,i)=>({...r,number:i+1,mph:Math.round(r.fpm/88*10)/10}));
const order=(a,b)=>a-b,unique=a=>Array.from(new Set(a)).sort((a,b)=>a.localeCompare(b)),makes=unique(all.map(d=>d.make)),sorted=a=>a.map(r=>r.fpm).sort(order);
const quant=(v,f)=>{let p=(v.length-1)*f,i=Math.floor(p);return v[i]+(p-i)*((v[i+1]??v[i])-v[i])};
const nav='#003556',blue='#3e6e91',wine='#8a2024',grey='#536878',line='#cbd7df';
let unit='fpm',view=0,marker=2310,rows=all,page=0,per=12,sortBy='row',dir=1,tableRows=[];
const inUnit=x=>unit==='fpm'?x:Math.round(x/88*10)/10,show=x=>unit==='fpm'?num(x):inUnit(x).toFixed(1),u=()=>unit.toUpperCase();
const clean=s=>s.toLowerCase().trim().replace(/[ .\-_/]/g,'');
function matches(d,raw){
 let q=raw.trim().toLowerCase().replace(/,/g,'');if(!q)return true;
 let match=q.match(/^(\d+(?:\.\d+)?)\s*(mph|fpm)?$/)
 if(match){let v=+match[1],k=match[2];if(k)return v===d[k];if(d.fpm===v||d.mph===v)return true;if(v<100)return false;if(q.includes('.'))return clean(d.model).startsWith(clean(q))}
 return clean(d.make+' '+d.model).includes(clean(q))
}
const options=(el,a)=>{let old=el.value;el.length=1;a.forEach(v=>el.add(new Option(v,v)));el.value=a.includes(old)?old:''};
options($('make'),makes);
function models(){options($('model'),unique(all.filter(d=>!$('make').value||d.make===$('make').value).map(d=>d.model)))}
models();
$('total').textContent=all.length;
const icons=['<circle cx="5" cy="12" r="2"/><circle cx="12" cy="8" r="2"/><circle cx="12" cy="16" r="2"/><circle cx="19" cy="12" r="2"/>','<path d="M3 3v18h18M5 17h4v-4h4V9h4V5h4"/>','<path d="M2 8v8M22 8v8M2 12h5m10 0h5M12 5v14"/><rect x="7" y="5" width="10" height="14"/>','<path d="M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z"/>','<path d="M5 7h12M9 17h10"/><circle cx="4" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="8" cy="17" r="2"/><circle cx="20" cy="17" r="2"/>'];
const names=['Beeswarm','Percentiles','Box plots','Pie chart','Model ranges'];
$('views').innerHTML=names.map((s,i)=>'<button data-v="'+i+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[i]+'</svg>'+s+'</button>').join('');
$('views').onclick=e=>{let btn=e.target.closest('button');if(!btn)return;clearPickedReading();view=+btn.dataset.v;draw()};
function filter(){pickedReading=null;rows=all.filter(d=>(!$('make').value||d.make===$('make').value)&&(!$('model').value||d.model===$('model').value)&&matches(d,$('search').value));page=0;refresh()}
$('make').onchange=()=>{$('model').value='';models();filter()};$('model').onchange=()=>{
 const d=all.find(r=>r.model===$('model').value);
 if(d){$('make').value=d.make;models()}
 filter();
 if(d)syncModel(d.model);
};
$('search').oninput=filter;
function resetFilters(){$('make').value='';$('model').value='';$('search').value='';$('lower').value='';$('upper').value='';$('local').value='';models();page=0}
function reset(){
 resetFilters();sortBy='row';dir=1;marker=2310;unit='fpm';view=0;
 $('film').open=false;loadClip(fieldClips[0].row,false);
 $('omit').selectedIndex=0;updateUnits();filter();
}
$('reset').onclick=reset;
$('clear').onclick=()=>{
 $('lower').value=$('upper').value=$('local').value='';
 page=0;sortBy='row';dir=1;table();
};
function choose(m,model='',v=marker){resetFilters();$('make').value=m;models();$('model').value=model;marker=v;view=0;filter();if(model)syncModel(model);$('stats').scrollIntoView({block:'start'})}
const studyMedian=quant(sorted(all),.5);
let pickedReading=null;
function clearPickedReading(){
 if(pickedReading){pickedReading=null;modelSummary()}
}
function modelSummary(){
 const make=$('make').value, query=$('search').value.trim();
 const example=!make && !query && !$('model').value && !pickedReading;
 const single=rows.length && rows.every(d=>d.model===rows[0].model);
 const model=$('model').value || pickedReading?.model || (example?'DLEX4000B':single && query?rows[0].model:'');
 const title=document.querySelector('.story b'), button=$('try');
 if(!rows.length){
  title.textContent='No matching readings';
  $('case').textContent='Clear the filters to see all '+all.length+' dryers.';
  button.textContent='Show all dryers';
  button.onclick=()=>choose('');
  return;
 }
 // Model summaries use the full model sample. Make and search summaries follow the chart.
 const sample=model?all.filter(d=>d.model===model):rows;
 const values=sorted(sample), n=sample.length, median=quant(values,.5);
 const brand=sample.every(d=>d.make===sample[0].make)?sample[0].make:'';
 const name=model?sample[0].make+' '+model:brand;
 const speed=x=>show(x)+' '+u();
 const reference='The median for all '+all.length+' dryers was '+speed(studyMedian)+'.';
 const count=new Set(sample.map(d=>d.model)).size;
 const group=model || count===1?'of this model':'across '+count+' models';
 let description;
 if(n===1) description='The only dryer tested for this '+(model?'model':'make')+' measured '+speed(values[0])+'.';
 else if(values[0]===values.at(-1)) description='All '+n+' dryers '+group+' measured '+speed(median)+'.';
 else description='The '+n+' dryers '+group+' ranged from '+show(values[0])+' to '+speed(values.at(-1))+'. Their median was '+speed(median)+'.';
 title.textContent=example?'Example: '+name:model?'Outlet readings for the '+name:brand?brand+' · '+(n===all.filter(d=>d.make===brand).length?'All models':'Matching models'):'Matching outlet readings';
 $('case').textContent=description+' '+reference;
 const comparing=!example && rows.length===n;
 button.textContent=comparing?'Compare all dryers':'View '+name+' ('+n+')';
 button.onclick=()=>comparing?choose('','',Math.round(median)):choose(sample[0].make,model,Math.round(median));
}
// A model median can identify a dryer only when one actual reading matches it.
function syncModel(model){
 const group=all.filter(r=>r.model===model),median=quant(sorted(group),.5);
 const exact=group.filter(r=>r.fpm===median);
 if(exact.length===1)syncReading(exact[0]);
}
function syncReading(d){
 $('omit').value=d.row;
 experiment();
}
function updateUnits(){
 for(const option of $('omit').options){
  const d=all.find(r=>r.row===+option.value);
  option.textContent='Reading '+d.number+' · '+show(d.fpm)+' '+u()+' · '+d.make+' '+d.model;
 }
 experiment();
}
function toggle(k){if(unit===k)return;unit=k;updateUnits();$('upper').value=$('lower').value='';page=0;refresh()}
$('fpm').onclick=()=>toggle('fpm');$('mph').onclick=()=>toggle('mph');
function refresh(){
 ['fpm','mph'].forEach(k=>$(k).setAttribute('aria-pressed',String(unit===k)));
 const n=rows.length,v=sorted(rows);
 $('stats').innerHTML=[['Readings',num(n),'of '+all.length],['Models',new Set(rows.map(r=>r.make+r.model)).size,''],['Median',n?show(quant(v,.5)):'—',n?u():''],['Observed range',n?(n===1?show(v[0]):show(v[0])+'–'+show(v.at(-1))):'—',n?u():'']].map(a=>'<div class="stat"><span>'+a[0]+'</span><strong>'+a[1]+' <em>'+a[2]+'</em></strong></div>').join('');
 $('from').textContent='Min '+u();$('to').textContent='Max '+u();
 modelSummary();
 draw();table()
}
const txt=(x,y,t,a='middle',c=grey,b=400,z=14)=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" text-anchor="'+a+'" fill="'+c+'" font-weight="'+b+'">'+fmt(t)+'</text>',ln=(x,y,x2,y2,c=line,w=1,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>',circ=(x,y,r,c,attr='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+attr+'/>';
const svg=(w,h,s,a,role='img')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" role="'+role+'" aria-label="'+fmt(a)+'">'+s+'</svg>';
function headline(t,h){$('title').textContent=t;$('hint').textContent=h}
function draw(){
 highlight(null);
 [...$('views').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===view)));
 $('options').innerHTML='';$('note').textContent='';$('err').textContent='';$('compare').hidden=view>1||!rows.length;
 if(!rows.length){headline('No readings match','Try another model or speed, or clear your filters.');$('plot').innerHTML='<button id="again">Show all readings</button>';$('again').onclick=()=>{resetFilters();filter()};return}
 if(view===3)return pie();
 if(view===2||view===4)return bands();
 headline(view?'Cumulative distribution of outlet speeds':'Air speed at the clothes dryer outlet',view?'The line shows the share of readings at or below each speed. The slider selects the comparison speed.':'Each dot is one dryer. Tap a dot to see its make, model and speed.');
 $('unit').textContent=u();$('value').value=unit==='mph'?show(marker):String(marker);$('speed').step=unit==='mph'?.1:1;
 const min=inUnit(1300),max=inUnit(4000);
 $('speed').min=min;$('speed').max=max;$('min').textContent=num(min)+' '+u();$('max').textContent=num(max)+' '+u();paint()
}
function paint(){
 const n=rows.length,swarm=view===0,spd=inUnit(marker),v=rows.map(d=>d[unit]).sort(order);
 let below=v.filter(x=>x<spd).length,equal=v.filter(x=>x===spd).length,above=n-equal-below;
 $('speed').value=spd;$('counts').innerHTML=[[below,'Lower'],[equal,'Equal'],[above,'Higher']].map(k=>'<div><b>'+k[0]+'</b>'+k[1]+'</div>').join('');
 const W=$('plot').clientWidth,mobile=W<550,left=swarm?24:48,right=W-26,min=inUnit(1300),max=inUnit(4000);
 const X=x=>left+(x-min)*(right-left)/(max-min),mx=X(spd), lab=show(marker)+' '+u();
 let s='',dots='',axis=205;const ticks=unit==='fpm'?(mobile?[1500,2250,3000,3750]:[1500,2000,2500,3000,3500,4000]):(mobile?[15,25,35,45]:[15,20,25,30,35,40,45]);
 highlight(swarm&&equal===1?rows.find(d=>d[unit]===spd):null);if(swarm){
  const r=W<400?4.35:W<700?5.5:7, gap=r*2+1.7;let pts=[];
  for(const d of [...rows].sort((a,b)=>a[unit]-b[unit])){
   let x=X(d[unit]),j=0,y=0;while(pts.some(p=>Math.hypot(p.x-x,p.y-y)<gap-.01)){j++;y=Math.ceil(j/2)*(j%2?1:-1)*gap}
   pts.push({x,y,d})
  }
  const top=Math.min(...pts.map(p=>p.y)),bot=Math.max(...pts.map(p=>p.y));axis=Math.max(170,bot-top+84);const base=(axis+35-top-bot)/2;
  s+=ln(left,base,right,base,'#dce6ec');
  pts.forEach(p=>{let d=p.d,hit=d[unit]===spd,attr='style="cursor:pointer" data-row="'+d.row+'" stroke="white" stroke-width="1.2"';dots+=circ(p.x,base+p.y,r,hit?wine:blue,attr).replace('/>','><title>'+fmt(d.make+' '+d.model+' · '+num(d.fpm)+' FPM · '+d.mph.toFixed(1)+' mph')+'</title></circle>')});
  $('note').textContent=equal===1?brief(rows.find(d=>d[unit]===spd)):equal>1?equal+' readings at '+lab+'. '+[...new Set(rows.filter(d=>d[unit]===spd).map(d=>d.make+' '+d.model))].join(', '):'No exact reading at '+lab+'. '+below+' lower and '+above+' higher.';
 }else{
  const Y=i=>axis-(axis-40)*i/n;
  for(let k=0;k<=4;k++){let y=Y(k*n/4);s+=ln(left,y,right,y)+txt(left-7,y+5,k*25+'%','end',grey,400,13)}
  let path='M'+left+' '+axis;
  v.forEach((x,i)=>{path+=' H'+X(x)+' V'+Y(i+1)});path+=' H'+right;
  s+='<path d="'+path+' V'+axis+' H'+left+'Z" fill="#e6f0f6"/><path d="'+path+'" stroke="'+blue+'" fill="none" stroke-width="2.8"/>';
  dots+=circ(mx,Y(below+equal),6,wine);
  $('note').textContent=(below+equal)+' of '+n+' readings ('+pct(below+equal,n)+') were at or below '+lab+'. '+above+' were higher.'
 }
 for(let t of ticks){s+=ln(X(t),34,X(t),axis,'#d9e4eb',1,'3 4')+txt(X(t),axis+22,num(t),'middle',grey,400,13)}
 const anchor=Math.max(55,Math.min(W-55,mx));
 s+=ln(left,axis,right,axis,'#90a8b6')+ln(mx,29,mx,axis,wine,1.7,'4 3')+txt(anchor,18,lab,'middle',wine,700,15)+dots;
 if(swarm && pickedReading){
  $('note').textContent=brief(pickedReading);
  highlight(pickedReading);
 }
 $('plot').innerHTML=svg(W,axis+30,s,$('title').textContent+'. '+$('note').textContent)
}
function brief(d){return d.make+' '+d.model+'   ·   '+num(d.fpm)+' FPM   /   '+d.mph.toFixed(1)+' mph   ·   Reading '+d.number}
$('plot').addEventListener('click',e=>{let id=e.target.closest('[data-row]')?.dataset.row;if(!id)return;let d=all.find(d=>d.row==id);marker=d.fpm;syncReading(d);pickedReading=d;modelSummary();draw()});
function applySpeed(v){
 clearPickedReading();
 // Preserve the exact FPM endpoints when the MPH scale rounds to one decimal.
 const tick=unit==='mph'?Math.round(v*10)/10:Math.round(v);
 marker=tick===inUnit(1300)?1300:tick===inUnit(4000)?4000:unit==='mph'?Math.round(tick*88):tick;
 $('value').value=unit==='mph'?show(marker):marker;
 $('err').textContent='';paint();
}
$('speed').oninput=e=>applySpeed(+e.target.value);
function readSpeed(){
 const raw=$('value').value.trim(),v=Number(raw.replace(/,/g,'')),sl=$('speed');
 if(!/^(?:[0-9]+|[0-9]{1,3},[0-9]{3})(?:[.][0-9]+)?$/.test(raw)||v<+sl.min||v>+sl.max){
  $('value').value=unit==='mph'?show(marker):marker;
  $('err').textContent='Enter '+sl.min+'–'+sl.max+' '+u()+'. Kept '+show(marker)+' '+u()+'.';
  return;
 }
 applySpeed(v)
}
$('value').onchange=readSpeed;$('value').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
function group(key){
 const g=new Map();rows.forEach(d=>{let k=key==='make'?d.make:d.make+' '+d.model;if(!g.has(k))g.set(k,[]);g.get(k).push(d)});return [...g].sort((a,b)=>a[0].localeCompare(b[0]))
}
function bands(){
 let byModel=view===4,g=group(byModel?'model':'make');
 if(byModel)g=g.filter(([_,a])=>a.length>1).sort((a,b)=>spread(b[1])-spread(a[1]));
 function spread(rs){const v=sorted(rs);return v.at(-1)-v[0]}
 headline(byModel?'Variation among dryers of the same model':'Distribution of outlet speeds by make',byModel?'Models with at least two readings, ordered by observed spread. Select a model to see its dots.':'The mark is the median. Boxes show the middle 50% and lines reach the extremes. Under five readings, each dot stands alone.');
 if(!g.length){$('plot').innerHTML='<div class="empty">No repeated models in this selection. <button id="rep">Show all repeated models</button></div>';$('rep').onclick=()=>{resetFilters();filter()};return}
 const X=x=>4+92*(x-1500)/2500;
 $('plot').innerHTML=g.map(([name,rs],j)=>{
 const v=sorted(rs),a=v[0],b=v.at(-1),Q=f=>X(quant(v,f)),count=v.length;
 const box=count>=5&&!byModel;
 let marks='';
 for(let t=1500;t<=4000;t+=500)marks+='<line x1="'+X(t)+'%" x2="'+X(t)+'%" y1="0" y2="34" stroke="#dce4ea"/>';
 if(byModel||box)marks+='<line x1="'+X(a)+'%" x2="'+X(b)+'%" y1="17" y2="17" stroke="'+blue+'" stroke-width="2"/>';
 if(box){marks+='<rect x="'+Q(.25)+'%" y="6" height="22" width="'+(Q(.75)-Q(.25))+'%" fill="#b7d4e3"/><line x1="'+Q(.5)+'%" x2="'+Q(.5)+'%" y1="3" y2="31" stroke="'+wine+'" stroke-width="3"/>';for(let t of [a,b])marks+='<line x1="'+X(t)+'%" x2="'+X(t)+'%" y1="10" y2="24" stroke="'+nav+'" stroke-width="2"/>'}
 else{let seen={};v.forEach(t=>{let offset=(seen[t]||0)-(v.filter(z=>z===t).length-1)/2;seen[t]=(seen[t]||0)+1;marks+=circ(X(t)+'%',17+offset*10,4.5,blue)})}
 let detail=box?'Median '+show(quant(v,.5)):byModel?'Spread '+show(b-a):'Individual readings';
 const alt=box?'Middle half '+show(quant(v,.25))+' to '+show(quant(v,.75))+' '+u():v.map(show).join(', ')+' '+u();
 return '<div class="groupRow"><div><button data-group="'+j+'">'+fmt(name)+'</button><small>'+count+(count===1?' reading':' readings')+'</small></div><svg role="img" aria-label="'+alt+'"><title>'+alt+'</title>'+marks+'</svg><div class="values"><b>'+show(a)+(count>1?'–'+show(b):'')+' '+u()+'</b><small>'+detail+'</small></div></div>'
 }).join('');
 document.querySelectorAll('[data-group]').forEach(btn=>btn.onclick=()=>{const r=g[+btn.dataset.group][1][0];choose(r.make,byModel?r.model:'',r.fpm)});
 $('note').textContent='All groups use the same scale, '+show(1500)+' to '+show(4000)+' '+u()+'. '+(byModel?'Each line connects the lowest and highest readings for one model.':'The readings describe the selected dryers.')
}
function pie(){
 headline('Share of tested dryers by make', 'Each slice shows the share of dryers in this selection. The percentages describe the study sample only.');
 let g=group('make').map(([k,v])=>[k,v.length]).sort((a,b)=>b[1]-a[1]),rest='';
 if(g.length>6){let other=g.splice(5);rest='Other makes include '+other.map(([m,n])=>m+' ('+n+')').join(', ')+'. ';g.push(['Other makes',other.reduce((s,r)=>s+r[1],0)])}
 let colors=[nav,'#4583a3','#8a2024','#cd963f','#38796c','#94879f'],s='',ar=0;
 let keys=g.map(([k,n],j)=>{
 let fraction=n/rows.length,a=ar,b=ar+2*Math.PI*fraction,co=colors[j];ar=b;
 let p=t=>(150+141*Math.sin(t))+' '+(150-141*Math.cos(t));
 if(fraction===1)s+=circ(150,150,141,co);
 else if(n)s+='<path d="M150 150 L'+p(a)+' A141 141 0 '+(fraction>.5?1:0)+' 1 '+p(b)+' Z" fill="'+co+'" stroke="white" stroke-width="1.6"><title>'+fmt(k)+' '+n+'</title></path>';
 if(fraction>.086){let c=(a+b)/2;s+=txt(150+93*Math.sin(c),156-93*Math.cos(c),pct(n,rows.length),'middle',j===3?'#102530':'white',700,15)}
 return '<div class="slice"><i style="background:'+co+'"></i>'+fmt(k)+'<b>'+n+'</b><span>'+pct(n,rows.length)+'</span></div>'
 }).join('');
 $('plot').innerHTML='<div class="pie">'+svg(300,300,s,'Composition of '+rows.length+' readings')+'<div>'+keys+'</div></div>';
 $('note').textContent=g.length===1?g[0][0]+' accounts for 100% of the current selection.':rest+'Choose a make above to explore its readings.'
}
const columns=[['row','No.'],['make','Make'],['model','Model'],['fpm','FPM'],['mph','MPH']];
$('heads').innerHTML=columns.map(([k,t])=>'<th scope="col"><button data-sort="'+k+'">'+t+'<svg aria-hidden="true" viewBox="0 0 12 18"><path d="M0 7 L6 1 L12 7Z"/><path d="M0 11 L6 17 L12 11Z"/></svg></button></th>').join('');
$('heads').onclick=e=>{let btn=e.target.closest('button');if(!btn)return;let k=btn.dataset.sort;dir=sortBy===k?-dir:1;sortBy=k;page=0;table()};
function table(){
 const lo=$('lower').value,hi=$('upper').value,query=$('local').value;
 tableRows=rows.filter(d=>matches(d,query)&&(lo===''||d[unit]>=+lo)&&(hi===''||d[unit]<=+hi));
 tableRows.sort((a,b)=>dir*(typeof a[sortBy]==='string'?a[sortBy].localeCompare(b[sortBy],undefined,{numeric:true}):a[sortBy]-b[sortBy])||a.row-b.row);
 const n=tableRows.length;
 $('result').textContent=n+' of '+all.length+' readings'+(rows.length!==all.length?' within the chart selection':'');
 $('msg').textContent=lo!==''&&hi!==''&&+lo>+hi?'Minimum exceeds maximum. Change the speed range.':'Tap a column heading to sort. Tap a model to compare all its readings.';
 document.querySelectorAll('th button').forEach(b=>{let on=b.dataset.sort===sortBy;
 b.parentElement.setAttribute('aria-sort',on?(dir===1?'ascending':'descending'):'none');b.querySelectorAll('path').forEach((p,i)=>p.setAttribute('fill',!on?'#aec8dc':(i===0)===(dir===1)?'white':'#51728b'))});
 $('body').innerHTML=tableRows.slice(page*per,(page+1)*per).map(d=>'<tr><td>'+d.number+'</td><td>'+fmt(d.make)+'</td><td><button data-id="'+d.row+'">'+fmt(d.model)+'</button></td><td>'+num(d.fpm)+'</td><td>'+d.mph.toFixed(1)+'</td></tr>').join('');
 $('prev').disabled=!page;$('next').disabled=(page+1)*per>=n;$('export').disabled=n===0;
 $('position').textContent=n?(page*per+1)+'–'+Math.min(n,(page+1)*per)+' of '+n:'No matches';
 if(!n)$('body').innerHTML='<tr><td colspan="5" style="display:table-cell;text-align:center;padding:24px">No matching readings. Check the table and chart filters.</td></tr>'
}
$('body').onclick=e=>{let b=e.target.closest('button');if(!b)return;const d=all.find(d=>d.row===+b.dataset.id);choose(d.make,d.model,d.fpm);pickedReading=d;syncReading(d);paint()};
['local','lower','upper'].forEach(k=>$(k).oninput=()=>{page=0;table()});
function paginate(v){page+=v;table();$('records').scrollIntoView({block:'start'})}
$('prev').onclick=()=>paginate(-1);$('next').onclick=()=>paginate(1);
$('export').onclick=()=>{
 const csv=['Reading number,Make,Model,FPM,MPH',...tableRows.map(r=>[r.number,r.make,r.model,r.fpm,r.mph.toFixed(1)].map(s=>'"'+String(s).replace(/"/g,'""')+'"').join(','))].join('\r\n');
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));a.download='Cox_Field_Readings.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
};
let timer;window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(rows.length&&view<2)paint()},120)});
refresh();
function highlight(d){
 $('jump').hidden=!d;
 if(!d)return;
 const found=fieldClips.find(c=>c.row===d.row&&c.model===d.model);
 $('watch').hidden=!found;
 if(found)$('watch').onclick=()=>{loadClip(found.row);openFilm()};
 $('inspect').onclick=()=>{$('omit').value=d.row;experiment();$('lab').scrollIntoView()};
}
const player=document.querySelector('video');
function loadClip(id,selected=true){
 const c=fieldClips.find(a=>a.row===+id),d=all.find(a=>a.row===c.row&&a.model===c.model);
 player.pause();
 if(selected)syncReading(d);
 player.preload=$('film').open?'metadata':'none';
 player.setAttribute('aria-label','Silent field test, '+d.make+' '+d.model+', reading '+d.number);
 for(const n of [8,9])if($('film'+n))$('film'+n).setAttribute('aria-pressed',String(c.number===n));
 player.poster=c.poster;player.src=c.file;$('clip').value=c.row;
 $('clipModel').textContent=d.make+' '+d.model;
 $('clipData').textContent='Reading '+d.number+' · '+num(d.fpm)+' FPM / '+d.mph.toFixed(1)+' mph';
 $('clipNote').textContent=c.note;
 $('locate').onclick=()=>{$('film').open=false;choose('','',d.fpm);pickedReading=d;syncReading(d);modelSummary();paint()};
}
function openFilm(){$('film').open=true;$('film').scrollIntoView()}
$('films').onclick=openFilm;
$('film').ontoggle=()=>{if($('film').open)player.preload='metadata';else player.pause()};
$('filmTitle').textContent='Field test examples · '+fieldClips.length+' videos';
fieldClips.forEach(c=>{const d=all.find(d=>d.row===c.row&&d.model===c.model);$('clip').add(new Option((c.number?'Video '+String(c.number).padStart(2,'0'):'Sample')+' · '+d.make+' · '+num(d.fpm)+' FPM',c.row))});
$('clip').onchange=()=>loadClip($('clip').value);
loadClip(fieldClips[0].row,false);
for(const n of [8,9])if($('film'+n))$('film'+n).onclick=()=>{
 const clip=fieldClips.find(c=>c.number===n);
 loadClip(clip.row);
 player.scrollIntoView({block:'nearest'});
 player.play().catch(()=>{});
};
if(location.hash==='#film')openFilm();
for(const d of [...all].sort((a,b)=>a.fpm-b.fpm))$('omit').add(new Option(num(d.fpm)+' · '+d.make+' '+d.model+' · Reading '+d.number,d.row));
function experiment(){
 const base=sorted(all),omit=+$('omit').value,number=all.find(d=>d.row===omit).number,rest=sorted(all.filter(d=>d.row!==omit)),med=v=>quant(v,.5),m=med(base);
 const model=unique(all.map(d=>d.make+' '+d.model)).map(k=>med(sorted(all.filter(d=>d.make+' '+d.model===k)))).sort(order);
 const a=quant(base,.25),b=quant(base,.75),x=v=>100*(v-a)/(b-a),change=v=>v===m?'no change':(unit==='mph' && Math.abs(v-m)<8.8?'less than 0.1':show(Math.abs(v-m)))+' '+u()+' '+(v>m?'higher':'lower');
 $('experiment').innerHTML=[['All '+base.length+' dryers',m],['Without reading '+number,med(rest)],['One median per model ('+model.length+')',med(model)]].map(([label,v],i)=>'<div class="trial"><span>'+label+'</span><b>'+show(v)+' '+u()+'</b></div><div class="rail" aria-hidden="true"><span style="left:'+x(Math.min(m,v))+'%;width:'+Math.abs(x(m)-x(v))+'%"></span><i style="left:'+x(m)+'%;background:#8a2024"></i>'+(i?'<i style="left:'+x(v)+'%"></i>':'')+'</div>').join('')+'<div class="trial"><span>Q1 · '+show(a)+' '+u()+'</span><span>Q3 · '+show(b)+' '+u()+'</span></div><p>Compared with the full median, setting aside reading '+number+' gives <b>'+change(med(rest))+'</b>. Counting each model once gives <b>'+change(med(model))+'</b>.</p>';
}
$('omit').onchange=experiment;updateUnits();
