/* Spielstände und Mehrspieler für Handy-Boss. Läuft nach dem Hauptskript. */
/* ---------- Spielstände ---------- */
/* Das laufende Spiel liegt wie bisher unter KEY. Andere Spiele und Kopien liegen einzeln, dazu ein Verzeichnis. */
const IX='hb_slots',SP='hb_slot_',rid=()=>Math.random().toString(36).slice(2,9);
let saves=[];try{saves=JSON.parse(localStorage.getItem(IX))||[]}catch{}
let slotDoc=null;
const ixSave=()=>{try{localStorage.setItem(IX,JSON.stringify(saves))}catch{}slotDoc?.('verzeichnis').set({list:saves}).catch(()=>{})};
async function putSlot(k,n,o=S){if(saves.length>=20){toast(_L[1333]);return false}
 const j=JSON.stringify(o),m={id:rid(),k,n:String(n),f:o.name,w:o.w,d:o.day,c:Math.round(o.cash),u:o.units,mp:o.mp?1:0,t:Date.now()};let ok1=false;try{localStorage.setItem(SP+m.id,j);ok1=true}catch{}
 if(slotDoc)try{await slotDoc('slot_'+m.id).set({json:j});ok1=true}catch{}
 if(!ok1){toast(_L[1334]);return false}saves.unshift(m);ixSave();return true}
async function getSlot(id){let j=null;try{j=localStorage.getItem(SP+id)}catch{}if(!j&&slotDoc)try{const q=await slotDoc('slot_'+id).get();if(q.exists)j=q.data().json}catch{}try{return j&&JSON.parse(j)}catch{return null}}
function delSlot(id){saves=saves.filter(q=>q.id!==id);try{localStorage.removeItem(SP+id)}catch{}slotDoc?.('slot_'+id).delete().catch(()=>{});ixSave()}
/* Hebt das laufende Spiel auf, bevor ein anderes beginnt */
const shelve=async()=>S.started?putSlot('game',S.mp?(_L[619]+" ")+S.mp.code:S.name):true;
function dSaves(){const row=(m,cur)=>`<div class="who"><span><b>${esc(m.n)}</b>${cur?(" <span class=\"role r1\">"+_L[1257]+"</span>"):m.k==='copy'?(" <span class=\"role r0\">"+_L[1335]+"</span>"):''}<br><small class="dim">${esc(m.f)} · ${dat(m.w+m.d/7)} · ${eur(m.c)} · ${big(m.u)} ${_L[682]}</small></span>${cur?'':`<div class="row"><button class="b" data-a="sload" data-v="${m.id}">${_L[774]}</button><button class="g" data-a="sdel" data-v="${m.id}">${_L[477]}</button></div>`}</div>`;
 open_(`<h2>${_L[770]}</h2>${S.started?`<p>${_L[1336]}</p><div class="opt"><h3><label for="sname">${_L[1337]}</label></h3><div class="row"><input type="text" id="sname" data-i="sname" placeholder="${esc(S.name+', '+dat(now_()))}" autocomplete="off" style="flex:1 1 180px;width:auto"><button class="b" data-a="ssave">${_L[481]}</button></div></div>`:''}
 <div>${S.started?row({n:S.mp?(_L[619]+" ")+S.mp.code:S.name,f:S.name,w:S.w,d:S.day,c:S.cash,u:S.units},1):''}${saves.map(m=>row(m)).join('')||(S.started?("<p class=\"dim\" style=\"padding-top:12px\">"+_L[1338]+"</p>"):("<p>"+_L[1339]+"</p>"))}</div>
 <p class="dim">${SM}</p><div class="row sp"><button class="g" data-a="shut">${_L[678]}</button>${S.started?("<button class=\"g\" data-a=\"reset\">"+_L[1340]+"</button>"):''}</div>`,'saves')}
Object.assign(A,{saves:()=>{dSaves();return 1},
 ssave:()=>{const n=$('sname').value.trim()||S.name+', '+dat(now_());$('sname').value='';putSlot('copy',n,{...S,mp:null}).then(k=>{if(k)toast((_L[1341]+" ")+n);if(dk==='saves')dSaves()});return 1},
 sload:v=>{const m=saves.find(q=>q.id===v);getSlot(v).then(async o=>{if(!ok(o))return toast(_L[1342]);if(S.started&&!await shelve())return;MP?.leave(1);if(m.k==='game')delSlot(v);load(o);save();toast((_L[1343]+" ")+m.n);if(S.mp)MP?.join(S.mp.code)});return 1},
 sdel:v=>{const m=saves.find(q=>q.id===v);ask(_L[1344],esc(m.n)+(" "+_L[1345]),'sdel2',v);return 1},sdel2:v=>{delSlot(v);dSaves();return 1}});

/* ---------- Mehrspieler: alle mit demselben Code sind in einem Raum ---------- */
/* Jeder schickt nur Kennzahlen seiner Firma. Werte der anderen werden geprüft und nie als HTML übernommen. */
const FC=['#d6336c','#0c8599','#e8890c','#6741d9','#2b8a3e','#a61e4d','#495057'],EMO=[_L[1346],_L[1347],_L[1348],_L[1349],_L[1350],_L[1351]];
const num=(v,a,b,d=0)=>Number.isFinite(+v)?clamp(+v,a,b):d,str=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,'').slice(0,n);
const dayNo=()=>S.w*7+S.day,value_=()=>S.cash-S.debt+act().reduce((a,p)=>a+p.stock*unit(p.d)*.5,0)+Object.keys(UP).reduce((s,k)=>s+UP[k].c.slice(0,S.up[k]).reduce((a,c)=>a+c*.5,0),0)+S.hist.slice(-12).reduce((a,b)=>a+b,0)*1.5;
MP=(()=>{let room=null,code='',st='',me0={},peers=new Map,off=[],seen=new Map,mine=0,t0=0,hostFlag=0,emo=null,last=0,lastJ='',set={end:10},over='';
 const ns=new Promise(r=>{const c=window.claude;if(!c)return r(webRoom);if(!c.use)return r(null);let d=0;const f=v=>{if(!d){d=1;r(v)}};c.use('room').then(f,()=>f(null));setTimeout(()=>f(null),20000)});
 const pid=()=>S.mp?.pid||(mine||=rid());
 function clean(p){const m=p.mt&&typeof p.mt==='object'?{id:str(p.mt.id,12),end:num(p.mt.end,1,30,10),go:num(p.mt.go,0,1e5)}:null;return{pid:str(p.pid,12),n:str(p.n,400)||_L[778],l:num(p.l,0,5)|0,t:num(p.t,0,9e15),h:p.h?1:0,day:num(p.day,0,2e4),sp:num(p.sp,0,10),mt:m&&m.id?m:null,val:num(p.val,-1e15,1e15),rev:num(p.rev,0,1e16),un:num(p.un,0,1e13),ms:num(p.ms,0,1),br:num(p.br,0,100),rc:num(p.rc,0,1,.01),sm:num(p.sm,.5,2,1),
  ph:(Array.isArray(p.ph)?p.ph:[]).slice(0,8).map(q=>({i:num(q?.i,0,1e6),n:str(q?.n,400),p:num(q?.p,1,1e6,1),c:/^#[0-9a-f]{6}$/i.test(q?.c)?q.c:'#888888',r:num(q?.r,1,10,5),u:SEG.map((_,s)=>num(q?.u?.[s],-15,9,-15)),a:num(q?.a,0,1),d:cleanD(q?.d)})),tr:p.tr&&TK[p.tr.k]&&TK[p.tr.k][1].length?{i:str(p.tr.i,8),n:str(p.tr.n,400),k:String(p.tr.k),v:num(p.tr.v,0,({color:9,pat:10,mat:FIN.length-1,form:6,ex:X.length-1,size:2})[p.tr.k]??0)|0,l:num(p.tr.l,1,90)}:null,e:p.e&&typeof p.e==='object'?{k:num(p.e.k,0,EMO.length-1)|0,t:num(p.e.t,0,9e15)}:null}}
 function pack(lim=3300){const A=act(),pl=places(),shop=stn('kasse')?1:0;const R={v:1,pid:pid(),n:S.name,l:S.logo,t:t0,h:hostFlag,day:S.mp?dayNo():0,sp:S.speed,mt:S.mp?{id:S.mp.id,end:S.mp.end,go:S.mp.go}:null,val:Math.round(value_()),rev:Math.round(S.rev),un:S.units,ms:+S.ms.toFixed(5),br:Math.round(S.brand),rc:reach(),sm:+(shop?sboost():.5).toFixed(2),
  ph:shop?A.filter(p=>pl.get(p.id)).sort((a,b)=>b.last-a.last).slice(0,8).map(p=>{const a=attrs(p.d);return{i:p.id,n:p.name,p:p.price,c:p.d.col,r:p.rate,u:SEG.map((_,s)=>+util(p,s,a).toFixed(2)),a:+aware(p).toFixed(3),o:p.d}}):[],tr:(t=>t&&S.mp?{i:t.i,n:t.n,k:t.k,v:t.v,l:+(t.len-(now_()-t.s)).toFixed(1)}:null)(S.tr.find(t=>t.own)),e:emo};const Z=()=>new TextEncoder().encode(JSON.stringify({...R,ph:R.ph.map(h=>({...h,o:0}))})).length;let z=Z();/* Riesige Namen passen nicht in die Übertragung: Freunde sehen dann den Anfang */for(const k of[120,40,14]){if(z<lim*.9)break;const c=s=>s.length>k?s.slice(0,k)+'…':s;R.n=c(R.n);for(const h of R.ph)h.n=c(h.n);if(R.tr)R.tr.n=c(R.tr.n);z=Z()}for(const h of R.ph){const d=cleanD(h.o);delete h.o;const n=new TextEncoder().encode(JSON.stringify(d)).length+6;if(z+n<lim){h.d=d;z+=n}}return R}
 function push(f){if(!room)return;const n=Date.now();if(!f&&n-last<900)return;const d=pack(),j=JSON.stringify(d);if(j===lastJ)return;last=n;lastJ=j;room.presence(d).catch(()=>{})}
 const list=()=>[...peers.values()],all=()=>{const q=clean(pack());q.me=1;q.on=1;return[q,...list()]},inM=()=>all().filter(p=>p.me||p.mt&&S.mp&&p.mt.id===S.mp.id);
 const order=(a,b)=>(b.h-a.h)||(a.t-b.t)||(a.pid<b.pid?-1:1),host=()=>{const l=all().filter(p=>p.on),m=l.filter(p=>p.mt);return(m.length?m:l).sort(order)[0]};
 const rank=()=>inM().sort((a,b)=>b.val-a.val),color=p=>p.me?'#2438e6':FC[list().map(q=>q.pid).sort().indexOf(p.pid)%FC.length];
 function onP(ch){const live=new Set;for(const q of ch.peers){if(q.sameTab||q.kind!=='viewer'||!q.presence?.pid)continue;const p=clean(q.presence);if(p.pid===pid())continue;live.add(p.pid);p.on=1;const o=peers.get(p.pid);
   if(!o)toast(p.n+(" "+_L[1352]));else if(S.mp&&p.mt?.id===S.mp.id)for(const h of p.ph)if(!o.ph.some(x=>x.i===h.i)){news(p.n+(" "+_L[1353]+" ")+h.n+(" "+_L[1354]+" ")+nf(h.p)+(" "+_L[1355]+" ")+nf(h.r,1)+'.');toast(p.n+(_L[1356]+" ")+h.n)}
   if(S.mp&&p.mt?.id===S.mp.id&&p.tr?.i&&!S.tr.some(t=>t.i===p.tr.i)){S.tr.push({i:p.tr.i,s:now_()-p.tr.l*.3,len:p.tr.l*1.3,k:p.tr.k,v:p.tr.v,p:1.2,n:p.tr.n,by:p.n});news(p.n+(" "+_L[1357])+(p.tr.n||tlab(p.tr))+'“.');toast(p.n+(" "+_L[1358]))}
   if(p.e&&p.e.t>(seen.get(p.pid)||t0)){seen.set(p.pid,p.e.t);toast(p.n+': '+EMO[p.e.k])}peers.set(p.pid,p)}
  for(const p of list())if(!live.has(p.pid)&&p.on){p.on=0;toast(p.n+(" "+_L[1359]))}
  const h=host();if(!h.me&&h.mt&&h.mt.id!==S.mp?.id&&h.mt.id!==over&&!(S.mp&&S.mp.done))begin(h.mt,h);show()}
 const show=()=>{if(dk==='multi')dMulti();else if(!$('dlg').open)guide()};
 /* Beginnt eine frische Firma für das Match; wer später kommt, bekommt Starthilfe */
 let starting=false;async function begin(mt,h){if(starting)return;starting=true;try{if(S.started&&!await shelve()){leave();return}const k={name:S.name.trim()||_L[403],logo:S.logo,limg:S.limg,imgs:S.imgs,snd:S.snd,designs:S.designs,lns:S.lns},p=pid();S={...fresh(),...k};W3?.reset();mkLines();grow_();S.started=true;S.cand=cand();S.d.txt=S.name;brandD();S.mp={code,id:mt.id,end:mt.end,go:mt.go,pid:p,h:hostFlag,t:t0};S.end=true;S.tut=-1;S.speed=h?h.sp||1:3;
   if(h&&h.day>21){S.w=Math.floor(h.day/7);S.day=h.day%7|0;const o=list().filter(q=>q.mt?.id===mt.id).map(q=>q.val);S.cash+=Math.max(0,Math.min(...o))*.6;for(const c of CAT)while(S.lv[c]+1<P[c].i.length&&P[c].i[S.lv[c]+1][1]<Y()-1)S.lv[c]++;S.cand=cand()}
   undo=[];tab='firma';pop=false;ltab='firma';part='teile';acc=0;dk=od='';$('dlg').close();news(_L[1360]);toast(_L[1361]);draw();save();push(1)}finally{starting=false}}
 async function join(c,open){c=String(c).toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==5){st=_L[1362];return show()}if(room)leave(1);st=_L[1363];code=c;show();const r=await ns;if(!r){st=_L[1364];code='';return show()}
  try{const q=await r.join('hb-'+c.toLowerCase());room=q;code=c;st='';t0=S.mp?.code===c?S.mp.t:Date.now();hostFlag=S.mp?.code===c?S.mp.h:open?1:0;lastJ='';peers=new Map;const er=e=>{if(room===q){room=null;off=[];st=_L[1365];show()}};off=[q.onPeers(onP,er)];push(1);show()}
  catch(e){st=e?.code==='not_permitted'||e?.code==='not_granted'?_L[1366]:e?.code==='limit_reached'?_L[1367]:_L[1368];code=S.mp?.code||'';show()}}
 function leave(q){off.forEach(f=>f());off=[];room?.leave().catch(()=>{});room=null;peers=new Map;code='';st='';hostFlag=0;mine=0;if(!q)show()}
 const act_=()=>!!S.mp&&!S.mp.done&&S.started;
 return{join,leave,push,set,rank,color,active:act_,all,get on(){return!!room},get code(){return code},get st(){return st},host,
  /* Gegner im selben Match, für die Marktberechnung */
  foes:()=>[...(act_()?list().filter(p=>p.mt?.id===S.mp.id&&!p.gone).map(p=>({n:p.n,c:color(p),p,rc:p.rc,sm:p.sm,ph:p.ph})):[]),...ghosts().map((p,i)=>({n:p.n,c:FC[(i+3)%FC.length],p,rc:p.rc,sm:p.sm,ph:p.ph,gh:1}))],clean,pack,
  start(){if(!room)return;begin({id:rid(),end:set.end,go:0},null)},emote(k){emo={k,t:Date.now()};push(1);toast((_L[1369]+" ")+EMO[k])},
  /* Zielzeit: der Gastgeber gibt den Takt vor, alle anderen holen auf */
  pace(dt){const h=host();if(h.me||!room)return S.speed*dt/DAY;S.speed=h.sp;const b=h.day-dayNo();return b>1?Math.min(b,8):b<-1?0:S.speed*dt/DAY},
  finish(){S.mp.done=1;over=S.mp.id;push(1);const r=rank();open_(`<h2>${r[0].me?_L[1370]:esc(r[0].n)+(" "+_L[1371])}</h2><p>${_L[1372]} ${S.mp.end} ${_L[1373]}</p>${rankT(r)}<div class="row sp"><button class="g" data-a="solo">${_L[1374]}</button><button class="b" data-a="multi">${_L[1375]}</button></div>`,'fin')}}})();
/* Firmen-Code: die eigene Firma als Text. Geht ganz ohne Konto und Verbindung, zum Beispiel per WhatsApp. */
let gc=[],gk='';const ghosts=()=>{const k=JSON.stringify((S.gh||[]).map(g=>[g.pid,g.at]));if(k!==gk){gk=k;gc=(S.gh||[]).map(g=>({...MP.clean(g),at:str(g.at,24)}))}return S.mp&&!S.mp.done?[]:gc};
const mypid=()=>{let p='';try{p=localStorage.getItem('hb_pid');if(!p)localStorage.setItem('hb_pid',p=rid())}catch{}return p||(window.hbp??=rid())};
const pipe=async(b,C)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(C)).arrayBuffer()),b64=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),unb=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function firmCode(){const d=MP.pack(3800);d.pid=mypid();d.at=dat(now_());delete d.mt;delete d.e;delete d.tr;const j=new TextEncoder().encode(JSON.stringify(d));try{return'HB1.'+b64(await pipe(j,new CompressionStream('deflate-raw')))}catch{return'HB0.'+b64(j)}}
async function readCode(t){const q=String(t).match(/HB([01])\.([A-Za-z0-9_-]{20,6000})/);if(!q)return null;try{let u=unb(q[2]);if(q[1]==='1')u=await pipe(u,new DecompressionStream('deflate-raw'));if(u.length>2e4)return null;const d=JSON.parse(new TextDecoder().decode(u)),c=MP.clean(d);if(!c.pid)return null;return{...d,at:str(d.at,24)}}catch{return null}}
Object.assign(A,{fcopy:()=>{firmCode().then(c=>{const e=$('fcode');if(e){e.value=c;e.hidden=false;e.select()}navigator.clipboard?.writeText(c).then(()=>toast(_L[1376]),()=>toast(_L[1377]))});return 1},
 fadd:()=>{const e=$('fin'),v=e.value;readCode(v).then(d=>{if(!d)return toast(_L[1378]);if(d.pid===mypid())return toast(_L[1379]);if(!S.started)return toast(_L[1380]);S.gh=[...(S.gh||[]).filter(g=>g.pid!==d.pid),d].slice(-6);e.value='';const n=MP.clean(d).n;news(n+(" "+_L[1381]));toast(n+(" "+_L[1382]));save();dMulti();draw()});return 1},
 fdel:v=>{S.gh=S.gh.filter((_,i)=>i!==+v);save();dMulti();return 1}});
function ghostUI(){const g=(S.gh||[]).map(x=>({...MP.clean(x),at:str(x.at,24)})),me=MP.clean(MP.pack()),L=[{...me,me:1,at:dat(now_())},...g.map((x,i)=>({...x,i}))].sort((a,b)=>b.val-a.val);
 return`<div class="pbox"><h3>${_L[1388]}</h3><p>${_L[1389]}</p>${S.started?`<div><button class="b" data-a="fcopy">${_L[1383]}</button></div><textarea id="fcode" readonly hidden rows="2" aria-label="${_L[1384]}"></textarea>`:''}
 <div class="row"><input type="text" id="fin" data-i="fin" placeholder="${_L[1390]}" aria-label="${_L[1390]}" autocomplete="off" style="flex:1 1 160px;width:auto"><button class="b" data-a="fadd">${_L[1391]}</button></div>
 ${g.length?`<div>${L.map((p,i)=>`<div class="rk ${p.me?'me':''}"><b class="pl">${i+1}</b><span><b>${esc(p.n)}</b>${p.me?(" "+_L[1385]):''}<br><small class="dim">${_L[1387]} ${esc(p.at)} · ${big(p.un)} ${_L[682]}</small></span><span><b class="num">${eur(p.val)}</b>${p.me?'':`<br><button class="lk" data-a="fdel" data-v="${p.i}">${_L[1386]}</button>`}</span></div>`).join('')}</div>`:''}</div>`}
const rankT=r=>`<div>${r.map((p,i)=>`<div class="rk ${p.me?'me':''}"><b class="pl">${i+1}</b><span><i class="cd" style="background:${MP.color(p)}"></i><b>${esc(p.n)}</b>${p.me?(" "+_L[1385]):''}${p.on?'':(" <span class=\"dim\">"+_L[1392]+"</span>")}<br><small class="dim">${big(p.un)} ${_L[1393]} ${Math.round(p.br)} · ${p.ph.length} ${p.ph.length===1?_L[790]:_L[791]} ${_L[1394]}</small></span><b class="num">${eur(p.val)}</b></div>`).join('')}</div>`;
function dMulti(){const M=MP,inp=$('mcode')?.value||'';if(!M.on){return open_(`<h2>${_L[700]}</h2>${ghostUI()}<h3 style="margin-top:6px">${_L[1397]}</h3><p>${_L[1398]}</p>
 <div class="opt"><h3><label for="mname">${_L[1399]}</label></h3><input type="text" id="mname" data-i="name" value="${esc(S.name)}" autocomplete="off"></div>
 <div class="hp"><div><b>${_L[1400]}</b><span>${_L[1401]}</span><button class="b" data-a="mopen">${_L[1402]}</button></div></div>
 <div class="opt"><h3><label for="mcode">${_L[1403]}</label></h3><div class="row"><input type="text" id="mcode" data-i="mcode" maxlength="6" value="${esc(inp||S.mp?.code||'')}" placeholder="${_L[1404]}" autocomplete="off" autocapitalize="characters" style="flex:1 1 140px;width:auto;text-transform:uppercase;letter-spacing:.12em"><button class="b" data-a="mjoin">${_L[1405]}</button></div></div>
 ${M.st?`<p><b>${esc(M.st)}</b></p>`:''}<p class="dim">${WEB?_L[1395]:_L[1396]}</p><button class="g" data-a="shut">${_L[1315]}</button>`,'multi')}
 const h=M.host(),r=S.mp?M.rank():M.all();open_(`<div class="row sp"><div><small class="dim">${_L[1422]}</small><div class="code">${esc(M.code)}</div></div><div class="row"><button class="g" data-a="mcopy">${_L[1423]}</button>${WEB?("<button class=\"b\" data-a=\"mlink\">"+_L[1406]+"</button>"):''}</div></div>
 ${S.mp&&!S.mp.done?`<h2>${_L[621]}</h2><p>${_L[1409]} ${dat(S.mp.end*48)}${_L[1410]}</p>${rankT(r)}${h.me?("<p class=\"dim\">"+_L[1407]+"</p>"):`<p class="dim">${esc(h.n)} ${_L[1408]}</p>`}`:`<h2>${_L[1421]}</h2><div>${r.filter(p=>p.on).map(p=>`<div class="rk ${p.me?'me':''}"><svg viewBox="0 0 24 24" width="26" height="26" style="color:${M.color(p)}"><path d="${LOGO[p.l]}" fill="currentColor"/></svg><span><b>${esc(p.n)}</b>${p.me?(" "+_L[1385]):''}</span><span class="dim">${p.pid===h.pid?_L[1411]:_L[1412]}</span></div>`).join('')}</div>
 ${h.me?`<div class="opt"><h3>${_L[1418]}</h3><div class="chips">${[[5,_L[299]],[10,_L[187]],[20,_L[1172]],[30,_L[1413]]].map(([y,n])=>`<button data-a="mend" data-v="${y}" aria-pressed="${M.set.end===y}">${n}<small>${_L[146]} ${2005+y}${_L[1414]} ${Math.round(y*48*7*DAY/10/60)} ${_L[1415]}</small></button>`).join('')}</div></div><button class="b" data-a="mstart">${r.filter(p=>p.on).length>1?_L[1416]:_L[1417]}</button>`:`<p>${_L[1419]} ${esc(h.n)} ${_L[1420]}</p>`}`}
 <div class="opt"><h3>${_L[1424]}</h3><div class="chips">${EMO.map((e,i)=>`<button data-a="memo" data-v="${i}">${e}</button>`).join('')}</div></div>
 <div class="row sp"><button class="g" data-a="mleave">${_L[1425]}</button><button class="${S.mp?'b':'g'}" data-a="shut">${S.started?_L[956]:_L[1315]}</button></div>`,'multi')}
const newCode=()=>Array.from({length:5},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random()*31|0]).join('');
Object.assign(A,{multi:()=>{if(S.mp?.done)S.mp=null;dMulti();return 1},mopen:()=>{MP.join(newCode(),1);return 1},mjoin:()=>{MP.join($('mcode').value);return 1},mend:v=>{MP.set.end=+v;dMulti();return 1},mstart:()=>{MP.start();return 1},memo:v=>{MP.emote(+v);return 1},
 mlink:()=>{const u=location.origin+location.pathname+'?m='+MP.code;navigator.clipboard?.writeText(u).then(()=>toast(_L[1426]),()=>toast((_L[1427]+" ")+MP.code));return 1},mcopy:()=>{navigator.clipboard?.writeText(MP.code).then(()=>toast(_L[1428]),()=>toast((_L[1427]+" ")+MP.code));return 1},
 mleave:()=>{if(S.mp&&!S.mp.done){ask(_L[1429],_L[1430],'solo','');return 1}MP.leave();return 1},
 solo:()=>{S.mp=null;S.end=S.w>=1440;MP.leave(1);shut();return 1}});
/* Alte Aktionen ergänzen: ein neues Spiel hebt das alte auf */
{const anew=A.anew,speed=A.speed;A.reset=()=>{ask(_L[1002],_L[1431],'anew','');return 1};
 A.anew=()=>{shelve().then(k=>{if(!k)return;if(MP.on)MP.leave(1);anew()});return 1};
 A.speed=v=>{if(MP.active()&&MP.on&&!MP.host().me)return toast(MP.host().n+(" "+_L[1432]));speed(v);MP.push(1)}}
