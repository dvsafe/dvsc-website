function resolvePostal(value){
 const code=String(value).trim().toUpperCase().replace(/\s/g,'');
 if(!/^[ABCEGHJKLMNPRSTVXY]\d[ABCEGHJKLMNPRSTVWXYZ](?:\d[ABCEGHJKLMNPRSTVWXYZ]\d)?$/.test(code))return {status:'invalid'};
 const prefix=code.slice(0,3),first=code[0];
 const firstMap={A:'NL',B:'NS',C:'PE',E:'NB',G:'QC',H:'QC',J:'QC',K:'ON',L:'ON',M:'ON',N:'ON',P:'ON',R:'MB',S:'SK',T:'AB',V:'BC',Y:'YT'};
 const north={X0A:'NU',X0B:'NU',X0C:'NU',X0E:'NT',X0G:'NT',X1A:'NT'};
 const key=first==='X'?north[prefix]:firstMap[first];
 if(!key)return {status:'unknown',prefix};
 return {status:'found',key,prefix,code:code.length===6?code.slice(0,3)+' '+code.slice(3):code};
}
if(typeof module!=='undefined')module.exports={resolvePostal};
