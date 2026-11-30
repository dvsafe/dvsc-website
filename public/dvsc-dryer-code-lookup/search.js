function norm(s){return String(s||'').toLowerCase().replace(/<[^>]*>/g,'').replace(/[^a-z0-9]/g,'');}
function distance(a,b){let row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let prev=row[0];row[0]=i;for(let j=1;j<=b.length;j++){let temp=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=temp;}}return row[b.length];}
function lookup(q,brand,data){let n=norm(q).slice(0,100),out=[];
if(!brand||brand==='All brands'){for(const b of [...new Set(data.map(r=>r.brand))].sort((a,b)=>b.length-a.length)){let bn=norm(b);if(n.startsWith(bn)&&n.length>bn.length){brand=b;n=n.slice(bn.length);break;}}}
for(const r of data){if(brand&&brand!=='All brands'&&r.brand!==brand)continue;let score=n?0:10,kind='Browse',matched='';
for(const c of r.codes){let a=norm(c);if(n&&a===n){score=100;kind='Exact match';matched=c;break;}if(n.length>=4&&a.includes(n)&&score<80){score=80;kind='Message match';matched=c;}if(n.length>=2&&Math.abs(n.length-a.length)<=2){let d=distance(n,a),limit=n.length>=7?2:1;if(d<=limit&&score<65-d){score=65-d;kind='Possible match';matched=c;}}}
if(n&&norm(r.brand)===n){score=90;kind='Brand match';}if(n.length>=5&&norm(r.scope).includes(n)&&score<85){score=85;kind='Model / scope match';}if(n.length>=4&&score<45&&norm([r.title,...(r.lines||[]),r.action].join(' ')).includes(n)){score=45;kind='Keyword match';matched='';}if(score)out.push({record:r,score,kind,matched});}
out.sort((a,b)=>b.score-a.score||a.record.brand.localeCompare(b.record.brand)||a.record.page-b.record.page);if(out.some(x=>x.score===100))out=out.filter(x=>x.score===100);return out;}
if(typeof module!=='undefined')module.exports={lookup,norm,distance};
