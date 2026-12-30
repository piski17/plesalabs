/* Investio – výpočty: FIFO, časový test (viac ako 1 rok), zisky a straty podľa roka, dividendy */
const addYear=d=>{const x=new Date(d+'T00:00:00');x.setFullYear(x.getFullYear()+1);return x};
const dd=(a,b)=>Math.round((b-a)/864e5);
function calc(tx,today){today=today||new Date();today.setHours(0,0,0,0);
 const byT={};[...tx].sort((a,b)=>a.d.localeCompare(b.d)||(a.k==='b'?-1:1)).forEach(t=>{if(t.k==='v')return;(byT[t.t]=byT[t.t]||[]).push(t)});
 const lots=[],sales=[],warn=[];
 for(const tk in byT){const open=[];for(const t of byT[tk]){
  if(t.k==='b'){open.push({t:tk,d:t.d,q:+t.q,p:+t.p,f:+t.f||0,q0:+t.q,id:t.id})}
  else if(t.k==='s'){let rest=+t.q;const sf=+t.f||0;
   while(rest>1e-9&&open.length){const l=open[0],q=Math.min(rest,l.q),buyF=l.f*(q/l.q0),sellF=sf*(q/+t.q);
    const free=new Date(t.d+'T00:00:00')>addYear(l.d),gain=q*(+t.p)-q*l.p-buyF-sellF;
    sales.push({t:tk,bd:l.d,sd:t.d,q,bp:l.p,sp:+t.p,gain,free,y:+t.d.slice(0,4),sid:t.id});l.q-=q;rest-=q;if(l.q<=1e-9)open.shift()}
   if(rest>1e-9)warn.push(`${tk}: predaj ${t.d} je o ${+rest.toFixed(6)} ks viac, ako bolo nakúpených`)}}
  open.forEach(l=>{const fd=addYear(l.d);fd.setDate(fd.getDate()+1);lots.push({...l,freeOn:fd,left:dd(today,fd)})})}
 const yrs={};sales.forEach(s=>{const y=yrs[s.y]=yrs[s.y]||{gain:0,loss:0,free:0,n:0,div:0,wh:0};y.n++;if(s.free)y.free+=s.gain;else if(s.gain>=0)y.gain+=s.gain;else y.loss+=s.gain});
 tx.filter(t=>t.k==='v').forEach(t=>{const y=yrs[+t.d.slice(0,4)]=yrs[+t.d.slice(0,4)]||{gain:0,loss:0,free:0,n:0,div:0,wh:0};y.div+=+t.p;y.wh+=+t.f||0});
 return{lots:lots.sort((a,b)=>a.left-b.left),sales,yrs,warn}}
if(typeof module!=='undefined')module.exports={calc};
