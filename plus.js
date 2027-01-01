/* Endlose Technik, Zusatzkameras, eigene Reihen, Handys der Konkurrenz und die Handy-Ansicht */

/* ---------- Endlose Technik ---------- */
/* Namen nach dem Ende der festen Liste, danach wird durchnummeriert */
const GN={form:[],display:[_L[1369],_L[1370],_L[1371]],chip:[_L[1372],_L[1373],_L[1374]],camera:[_L[1375],_L[1376],_L[1377]],battery:[_L[1378],_L[1379],_L[1380]],soft:[_L[1381],_L[1382],_L[1383]],material:[_L[1384],_L[1385],_L[1386]]};
const P0=Object.fromEntries(CAT.map(c=>[c,P[c].i.length]));
function gen(c){const l=P[c].i,k=l.length-P0[c],z=l[P0[c]-1],q=GN[c],y=l.at(-1)[1]+4,w=v=>1+.11*(v-2005);l.push([c==='form'?(_L[1387]+" ")+(k+2)+'.0':k<q.length?q[k]:q.at(-1)+' '+(k-q.length+2),y,Math.round(z[2]*w(y)/w(z[1]))])}
/* Es gibt immer mindestens vier weitere Stufen, egal wie weit man ist */
function grow_(y=Y()){for(const c of CAT){let n=0;while(n++<400&&(P[c].i.length<S.lv[c]+5||P[c].i.at(-1)[1]<y+9))gen(c)}}
/* Nach der letzten Bauform wird die Bauweise aller Formen moderner */
const fgen=()=>Math.max(0,S.lv.form-P0.form+1);

/* Dauer-Forschung: beliebig oft, jede Stufe bringt ein kleines Plus für immer */
const INF=[['prod',_L[1388],_L[1389]],['tempo',_L[1390],_L[1391]],['test',_L[1392],_L[1393]],['perf',_L[1394],_L[1395]],['cam',_L[1396],_L[1397]],['batt',_L[1398],_L[1399]],['style',_L[1400],_L[1401]],['qual',_L[1402],_L[1403]],['ruhm',_L[1404],_L[1405]]];
const inf=k=>S.inf[k]||0,devs=()=>fac(pow(1))*(1+.04*inf('tempo'));
const infSum=()=>['perf','cam','batt','style','qual'].reduce((a,k)=>a+inf(k),0);

/* ---------- Zusatzkameras: id, Name, Jahr, Kosten, Plus je Gruppe, Aussehen [Radius, Glas, Ring], Erklärung ---------- */
const CAMS=[['macro',_L[1406],2006,2,[1,2,0,2,0],[.72,'#27402a',''],_L[1407]],['weit',_L[1408],2007,3,[2,3,1,2,1],[1.1,'#1b3a78',''],_L[1409]],['zoom',_L[1410],2008,4,[2,3,1,2,1],[1,'#3a1f5c',''],_L[1411]],['nacht',_L[1412],2010,5,[4,1,1,2,0],[1.15,'#0c4a3a',''],_L[1413]],['mono',_L[1414],2011,4,[1,0,2,2,2],[.95,'#55585f',''],_L[1415]],['tief',_L[1416],2013,5,[4,3,0,1,1],[.85,'#5c2340',''],_L[1417]],['slow',_L[1418],2014,6,[5,2,0,3,0],[.95,'#1c5a1e','#58b368'],_L[1419]],['d360','360-Grad-Kamera',2016,9,[4,2,1,4,0],[1.2,'#101c40','#c9cdd6'],_L[1420]],['tele',_L[1421],2018,13,[2,3,2,5,1],[1.1,'#401a10',''],_L[1422]],['lidar','3D-Scanner',2019,10,[1,1,4,5,0],[.75,'#2a0508','#15161a'],_L[1423]],['therm',_L[1424],2020,15,[0,2,5,4,1],[.95,'#c77a12','#d9a441'],_L[1425]],['mikro',_L[1426],2021,11,[3,2,1,4,0],[.85,'#14333a','#f4f4f2'],_L[1427]],['stern',_L[1428],2022,16,[3,1,0,6,1],[1.25,'#1e0f4a',''],_L[1429]],['unter',_L[1430],2024,17,[4,5,0,2,0],[1,'#0a5a78','#ffd21f'],_L[1431]],['holo',_L[1432],2028,28,[5,3,3,6,1],[1.1,'#0fb6c9','#9feaf2'],_L[1433]],['quant',_L[1377],2032,42,[3,3,5,8,2],[1.1,'#7a2fff','#c9b3ff'],_L[1434]]];
const CMAX=6,CI=id=>CAMS.find(c=>c[0]===id),dcams=d=>d.camera>0?(d.cams||[]).filter(CI):[];
/* Anordnung für beliebig viele Linsen. Jede Linse: x, y, Radius, Art */
function camGrid(d,n){const ids=dcams(d),t=[...Array(n).fill(''),...ids],N=t.length,r0=(d.camera>4?13:11.5)*(N>6?.82:N>4?.9:1),g=r0*2+6,L=[],rad=k=>r0*(k?Math.min(1.12,CI(k)[5][0]):1);let w,h,e,f;
 if(d.cam===3){const R=Math.max(r0*1.45,N*g/6.283),q=R+r0+7;w=h=q*2;e=q;t.forEach((k,i)=>{const a=i/N*6.283-1.57;L.push([q+Math.cos(a)*R,q+Math.sin(a)*R,rad(k),k])});f=[q,q]}
 else{const c=d.cam===0?(N>4?2:1):d.cam===1?Math.ceil(Math.sqrt(N)):Math.min(5,N>5?Math.ceil(N/2):N),rw=Math.ceil(N/c);t.forEach((k,i)=>L.push([r0+6+(i%c)*g,r0+6+(i/c|0)*g,rad(k),k]));w=c*g+6;h=rw*g+6;e=Math.min(w,h)/(d.cam===1?4:2.2);const fr=c*rw-N;if(fr)f=[r0+6+(c-1)*g,r0+6+(rw-1)*g];else if(d.cam===2){f=[w+4,h/2];w+=15}else{f=[w/2,h+3];h+=14}}
 const k=Math.min(1,(d.form===5?94:116)/w,172/h);return{w:w*k,h:h*k,e:e*k,L:L.map(l=>[l[0]*k,l[1]*k,l[2]*k,l[3]]),f:f&&f.map(v=>v*k)}}
function vCams(){const d=S.d,on=dcams(d);return tech('camera')+(d.camera<1?("<p>"+_L[1435]+"</p>"):`<div class="opt"><h3>${_L[734]} <span>${on.length} ${_L[563]} ${CMAX}</span></h3><div class="chips">${CAMS.map(c=>S.km.includes(c[0])?`<button data-a="xcam" data-v="${c[0]}" aria-pressed="${on.includes(c[0])}">${c[1]}<small>${c[6]} · ${xold(c[2])?(_L[517]+" "):''}${nf(age(c[3],c[2]),2)} €</small></button>`:c[2]<=Y()+4?`<button class="lock" data-a="rq" data-v="k:${c[0]}">${c[1]}<small>${S.res.some(r=>r.id==='k:'+c[0])?_L[482]:(_L[483]+" ")+pc_(node('k:'+c[0]))+(" "+_L[484])}</small></button>`:'').join('')}</div></div>${d.form===1?'':ch('cam',_L[278],CAM)}<div><button class="g" data-a="camod">${_L[1436]}</button></div>`)}

/* ---------- Eigene Reihen ---------- */
/* q = Preisklasse 0 (sehr günstig) bis 100 (Luxus), f = Zielgruppe oder -1 */
const LI=d=>LINES[d.line??1]||LINES[1],QN=q=>q<20?_L[1437]:q<42?_L[1438]:q<62?_L[1113]:q<82?_L[1439]:_L[1440];
const lrow=l=>{const q=l.q/100,m=(a,b)=>a+(b-a)*q;return[l.n,(l.f<0?_L[1441]:(_L[914]+" ")+SEG[l.f].n)+', '+QN(l.q).toLowerCase(),m(.55,1.9),m(.68,1.35),m(.88,1.08),m(.8,1.42),m(41,56),l.f]};
const mkLines=()=>{LINES.length=3;for(const l of S.lns)LINES.push(lrow(l))};
const lbg=i=>{const c=S.lns[i-3]?.c;return c?`style="background:${c};color:${hsl(c)[2]>.55?'#15171c':'#fff'}"`:''};
let LE=null;
function dLine(){const e=LE,r=lrow(e),p=v=>(v>=1?'+ ':'− ')+Math.round(Math.abs(v-1)*100)+' %',used=e.i>=0&&[S.proj,...S.phones].some(x=>x&&(x.d.line??1)===e.i+3);
 open_(`<h2>${e.i<0?_L[1442]:_L[1443]}</h2><div class="opt"><h3><label for="lnn">${_L[1450]}</label></h3><input type="text" id="lnn" data-i="lnn" maxlength="10" value="${esc(e.n)}" placeholder="${_L[1451]}" autocomplete="off"></div>
 <div class="opt"><h3>${_L[217]}</h3><div class="chips sw">${COL.map(([h,n])=>`<button data-a="lnset" data-k="c" data-v="${h}" style="background:${h}" aria-label="${n}" aria-pressed="${h===e.c}"></button>`).join('')}<label>${_L[443]}<input type="color" id="lnc" data-i="lnc" value="${e.c}"></label></div></div>
 <div class="opt"><h3><label for="lnq">${_L[1452]}</label><b id="lnqt">${QN(e.q)}</b></h3><input type="range" id="lnq" data-i="lnq" min="0" max="100" step="5" value="${e.q}"></div>
 <div class="opt"><h3>${_L[1453]}</h3><div class="chips">${[_L[1444],...SEG.map(s=>s.n)].map((n,i)=>`<button data-a="lnset" data-k="f" data-v="${i-1}" aria-pressed="${e.f===i-1}">${n}</button>`).join('')}</div></div>
 <div class="sum"><span>${_L[1454]}</span><b>${p(r[5])}</b><span>${_L[1455]}</span><b>${p(r[2])}</b><span>${_L[1456]}</span><b>${p(r[3])}</b><span>${_L[1457]}</span><b>${p(r[4])}</b>${e.f<0?'':`<span>${_L[1445]} ${SEG[e.f].n}</span><b class="good">${_L[1446]}</b><span>${_L[1447]}</span><b>${_L[1448]}</b>`}</div>
 <div class="row sp"><button class="g" data-a="lnback">${_L[947]}</button>${e.i>=0&&!used?("<button class=\"g\" data-a=\"lndel\">"+_L[476]+"</button>"):''}<button class="b" data-a="lnok">${e.i<0?_L[1449]:_L[480]}</button></div>`,'line')}
const lineSec=()=>`<div class="sec"><h2>${_L[1461]}</h2>${S.lns.length?`<div>${S.lns.map((l,i)=>{const q=S.phones.filter(p=>p.d.line===i+3);return`<div class="who"><span><span class="lnb" ${lbg(i+3)}>${esc(l.n)}</span><br><small class="dim">${lrow(l)[1]} · ${q.length} ${q.length===1?_L[782]:_L[783]}, ${big(q.reduce((a,p)=>a+p.sold,0))} ${_L[671]}</small></span><button class="g" data-a="lnedit" data-v="${i}">${_L[1458]}</button></div>`}).join('')}</div>`:("<p>"+_L[1459]+"</p>")}${S.lns.length<6?("<div><button class=\"g\" data-a=\"lnnew\">"+_L[1460]+"</button></div>"):''}</div>`;
const lnBack=()=>{LE=null;if(L&&L.cols&&L.b===undefined){dDev()}else shut();return 1};
Object.assign(A,{lnnew:()=>{LE={i:-1,n:'',c:'#7a3fd0',q:50,f:-1};dLine();return 1},lnedit:v=>{LE={i:+v,...S.lns[v]};dLine();return 1},lnset:(v,e)=>{const k=e.dataset.k;LE[k]=k==='f'?+v:v;dLine();return 1},lnback:lnBack,
 lnok:()=>{const{i,...l}=LE;l.n=l.n.trim();if(!l.n){toast(_L[1462]);return 1}if(LINES.some((q,k)=>k!==i+3&&q[0].toLowerCase()===l.n.toLowerCase())){toast(_L[1463]);return 1}if(i<0){S.lns.push(l);if(L)L.line=S.lns.length+2}else S.lns[i]=l;mkLines();if(L&&i<0)L.name=lname();toast((_L[1464]+" ")+l.n+(i<0?(" "+_L[1465]):(" "+_L[964])));save();lnBack();draw();return 1},
 lndel:()=>{const i=LE.i;S.lns.splice(i,1);for(const x of[S,S.proj,...S.phones])if(x&&x.d.line>i+3)x.d.line--;if(S.d.line>=S.lns.length+3)S.d.line=1;mkLines();save();shut();LE=null;draw();return 1},
 xcam:v=>{keep();const c=S.d.cams||[];if(!c.includes(v)&&dcams(S.d).length>=CMAX)return toast((_L[1466]+" ")+CMAX+(" "+_L[1467]));S.d.cams=c.includes(v)?c.filter(q=>q!==v):[...c,v];if(W3&&(W3.side!=='b'||W3.v==='i'))W3.view('b');W3?.pulse('camera')},
 camod:()=>{part='teile';ptc='camera';W3?.view('b')}});
Object.assign(XI,{lnn:v=>{LE.n=v},lnq:v=>{LE.q=+v;dLine()},lnc:v=>{LE.c=v}});

/* ---------- Konkurrenz ---------- */
/* Grundstärke steigt jede Woche. Wer viel Marktanteil hat, wird härter angegriffen. */
const RB=[{s:[_L[1468],_L[1469],_L[1470]],l:3,c:['#ff6fae','#ffd21f','#1fa35c','#1f6fe5','#7a3fd0'],p:[1,3,4,5]},{s:[_L[1471],_L[1472],_L[1473]],l:5,c:['#1f6fe5','#9aa0a8','#f4f4f2','#1fa35c'],p:[0,0,2,0]},{s:[_L[1474],_L[1475],_L[1476]],l:1,c:['#17181c','#7a3fd0','#f4f4f2','#ff8a1f','#9aa0a8'],p:[0,6,1,0]},{s:[_L[1477],_L[1478],_L[1479]],l:2,c:['#17181c','#9aa0a8','#f4f1ea','#3b4a63'],p:[0,0,0,2]}];
const rstr=i=>S.riv[i]+S.rv[i]+(S.rb&&S.rb.i===i&&S.rb.w>S.w?5:0),rlev=i=>Math.max(1,Math.round(12+rstr(i)));
function rivWeek(){const g=clamp((S.ms-.14)*4,0,1.5)+.1;S.rv=S.rv.map((v,i)=>v+g/48*(.7+.6*((i*7+(S.w/48|0)*3)%5)/4));if(S.rb&&S.rb.w<=S.w)S.rb=null;
 if(!S.rb&&S.ms>.03&&S.w%4===0&&Math.random()<.07+S.ms*.12){const i=Math.random()*4|0,t=Math.random()*3|0;S.rb={i,w:S.w+8+(Math.random()*6|0)};const q=rivPhones(i)[t];news([RIV[i].n+(" "+_L[1480]+" ")+q.name+(" "+_L[1481]),RIV[i].n+(" "+_L[1482]+" ")+q.name+'.',RIV[i].n+(" "+_L[1483]+" ")+q.name+(" "+_L[1484])][t]);toast(RIV[i].n+(" "+_L[1485]))}}
const rcache=new Map;
/* Handys der Marken: aus Marke und Jahr berechnet, darum bei jedem Laden gleich */
function rivPhones(i,y=Math.floor(Y())){const id=i+'-'+y;if(rcache.has(id))return rcache.get(id);const B=RB[i],grow=P.chip.i.at(-1)[1]<y+3;if(grow)grow_(y);let z=(i+1)*7919+y*104729;const rn=()=>(z=z*16807%2147483647)/2147483647,lvl=(c,o)=>{let k=0;P[c].i.forEach((q,j)=>{if(q[1]<=y+o)k=j});return k};
 const out=[1.6,-.2,-3].map((o,t)=>{const fl=lvl('form',o-(i===3?2:0)),form=t===0&&y>=2026&&y%2?5:Math.min(y>2034?[4,6][rn()*2|0]:6,fl===5?4:fl),col=B.c[(y+t*2)%B.c.length],cols=B.c.filter(c=>c!==col).slice(0,[3,4,2][t]),m=Math.min(14,[0,1,3,5,7,3,6][Math.min(6,lvl('material',o))]+(i===2&&t===0?1:0));
  const d={...fresh().d,form,display:Math.max(MINDISP[form],lvl('display',o)),chip:lvl('chip',o+(i===2?1:0)),camera:lvl('camera',o+(i===0?1:0)),battery:lvl('battery',o+(i===1?1.5:0)),soft:lvl('soft',o+(i===3?1:0)),material:lvl('material',o),ex:X.filter(x=>x[2]<=y+o-1).map(x=>x[0]).filter((x,k)=>x!=='stift'&&x!=='sos'&&(rn()<.6||k<2)),size:t===2?0:t?1:2,col,cols,frame:rn()<.5?'#17181c':rn()<.6?'#aeb3bd':mix(col,'#000000',.35),pat:t?B.p[(y+t)%4]:0,pc:mix(col,hsl(col)[2]>.5?'#000000':'#ffffff',.3),r:[34,16,24,10][i]+(rn()*6|0),cam:(i+t+y)%4,wall:(i*2+t+y)%9,lt:0,sym:B.l,txt:RIV[i].n,ls:45,nm:1,co:RIV[i].n,line:t,fg:Math.max(0,fl-6),cams:CAMS.filter(c=>c[2]<=y+o-1).map(c=>c[0]).filter(()=>rn()<.5).slice(-[3,2,1][t]),p:{back:{m},frame:{m:m>2?(i===2?3:4):1},camera:{x:[0,50,0,100][i]},keys:{s:[1,0,2,0][i]},nav:{s:[3,0,1,2][i]},fcam:{s:[0,1,0,2][i]},display:{b:20+t*25}}};
  return{id:'r'+id+'-'+t,name:B.s[t]+' '+(y-2004),d,co:RIV[i].n,b:i,y,price:Math.max(9,Math.round([1.3,1,.62][t]*120*(1+.11*(y-2005))*(.92+rn()*.16)/10)*10-1),one:1,t}});
 rcache.set(id,out);if(rcache.size>60)rcache.delete(rcache.keys().next().value);return out}
const rateOf=d=>{const a=attrs(d);return clamp(Math.round((5.6+(AT.reduce((s,[k])=>s+a[k],0)/7+d.ex.length*.8-LI(d)[6])/10)*10)/10,1,10)};
const rweek=p=>Math.round((S.rs[p.b]||0)*world()/48*[.27,.48,.25][p.t]);
/* Handys von Freunden: nur geprüfte Werte aus fremden Daten übernehmen */
const HEX=/^#[0-9a-f]{6}$/i;
function cleanD(o){if(!o||typeof o!=='object')return null;const n=(v,a,b,d=0)=>Math.round(num(v,a,b,d)),h=(v,d)=>HEX.test(v)?String(v):d,d={form:n(o.form,0,6),ex:X.map(x=>x[0]).filter(x=>Array.isArray(o.ex)&&o.ex.includes(x)),cams:Array.isArray(o.cams)?[...new Set(o.cams)].filter(c=>typeof c==='string'&&CI(c)).slice(0,CMAX):[],size:n(o.size,0,2,1),col:h(o.col,'#888888'),cols:(Array.isArray(o.cols)?o.cols:[]).filter(c=>HEX.test(c)).slice(0,9).map(String),frame:h(o.frame,'#17181c'),pat:n(o.pat,0,10),pc:h(o.pc,'#ffd21f'),r:n(o.r,3,60,22),cam:n(o.cam,0,3),wall:n(o.wall,0,8),lt:n(o.lt,0,3),sym:n(o.sym,0,5),img:-1,txt:str(o.txt,18),tf:n(o.tf,0,4),lc:h(o.lc,0),ls:n(o.ls,0,100,60),ly:n(o.ly,0,100,50),lr:o.lr?1:0,nm:o.nm?1:0,fg:n(o.fg,0,300),line:n(o.line,0,2,1),p:{}};
 if(d.lt===1)d.lt=3;for(const c of CAT)if(c!=='form')d[c]=n(o[c],0,300);d.display=Math.max(d.display,MINDISP[d.form]);const Q=[...PT.flatMap(p=>p[4]),['logo.x','','r',0,100],['logo.a','','r',-180,180],['logo.m','','s',[0,1,2,3,4]]],I=o.p&&typeof o.p==='object'?o.p:{};
 for(const[k,,t,a,b]of Q){const[u,w]=k.split('.');if(!w||t==='i')continue;const v=Object.hasOwn(I,u)&&I[u]&&typeof I[u]==='object'&&Object.hasOwn(I[u],w)?I[u][w]:undefined;if(v===undefined||v===null)continue;const r=t==='c'?h(v,0):t==='m'?n(v,0,14):t==='r'?n(v,a,b,a):t==='s'?n(v,0,a.length-1):t==='o'?(v?1:0):str(v,18);if(r!==0||t!=='c')(d.p[u]??={})[w]=r}
 return d}
const lvCap=d=>{let m=0;for(const c of CAT)if(c!=='form')m=Math.max(m,d[c]);let k=0;for(const c of CAT)if(c!=='form')while(P[c].i.length<=d[c]&&k++<2200)gen(c);let j=0;while(P.form.i.length<=6+(d.fg||0)&&j++<320)gen('form');return d};
const friends=()=>(MP?.foes()||[]).map((f,k)=>({n:f.n,c:f.c,l:f.ph.filter(h=>h.d).map(h=>({id:'f'+f.p.pid+'-'+h.i+(f.p.at||''),name:h.n,co:f.n,d:{...lvCap(h.d),co:f.n},price:h.p,rate:h.r,fr:1,one:1}))})).filter(f=>f.l.length);

/* ---------- Handy-Ansicht ---------- */
let VW=null;
const vfind=id=>{if(id[0]==='r'){const[i,y,t]=id.slice(1).split('-').map(Number);return rivPhones(i,y)[t]}if(id[0]==='f')return friends().flatMap(f=>f.l).find(p=>p.id===id);const p=S.phones.find(q=>q.id===+id);return p&&{...p,co:S.name,me:1}};
const ccard=p=>`<button data-a="see" data-v="${esc(p.id)}">${mini(p)}<b>${esc(p.name)}</b><span class="num">${nf(p.price)} €</span></button>`;
function rivSec(){const F=friends();return`<div class="sec"><h2>${_L[680]}</h2><p class="dim">${_L[1488]}</p>${F.map(f=>`<h3><i class="cd" style="background:${f.c}"></i>${esc(f.n)} <span class="dim" style="font-weight:500">${_L[686]}</span></h3><div class="arch">${f.l.map(ccard).join('')}</div>`).join('')}${RIV.map((r,i)=>`<div class="row sp" style="margin-top:8px"><h3><i class="cd" style="background:${RCOL[i]}"></i>${r.n}</h3><span class="dim">${_L[1487]} ${rlev(i)}${S.rb?.i===i?(" · <b class=\"bad\">"+_L[1486]+"</b>"):''}</span></div><div class="arch">${rivPhones(i).map(ccard).join('')}</div>`).join('')}</div>`}
const vcol=()=>allc(VW.d),vdes=()=>VW.ci?vari(VW.d,vcol()[VW.ci]):VW.d;
function vShow(){const v=VW;if(!v){tab=ltab='markt';return draw()}const d=vdes(),C=vcol(),a=attrs(d),mine=act().length?[...act()].sort((p,q)=>q.rate-p.rate).find(p=>p.id!==v.id):null,b=mine&&attrs(mine.d),now=vfind(v.id)||v;
 if(W3)W3.phone(d);else morph($('flat'),stage(d,v.co));const fl=[0,1,1,0,0,1,0][d.form];
 morph($('tools'),W3?`<div>${[['f',_L[506]],['b',_L[507]],['s',_L[500]],['u',_L[501]],['o',_L[502]],['i',_L[503]]].map(([k,n])=>`<button data-a="view" data-v="${k}" aria-pressed="${'suoi'.includes(k)?W3.v===k:W3.side===k&&!'suoi'.includes(W3.v||'-')}">${n}</button>`).join('')}${fl?`<button data-a="view" data-v="t">${W3.closed?_L[504]:_L[505]}</button>`:''}</div>`:'');
 const row=(n,x)=>`<span>${n}</span><b>${x}</b>`,ring=v.me&&hasTone('ring',v.d.ring);
 morph($('show_'),`<div class="wrap" style="display:grid;gap:22px"><div><button class="lk" data-a="vback">${_L[508]}</button><div class="row sp"><h2>${esc(v.name)}</h2><span>${v.me||v.b>=0?lb(v.d):''} ${olb(d)}</span></div><p class="dim">${esc(v.co)}${v.b>=0?', '+v.y:v.me?(_L[1489]+" ")+dat(v.w):_L[1490]}</p></div>
 <div class="facts num"><div class="kv"><small>${_L[1501]}</small><b>${nf(now.price)} €</b></div><div class="kv"><small>${_L[638]}</small><b>${nf(v.rate??rateOf(d),1)}</b></div>${v.me?`<div class="kv"><small>${_L[659]}</small><b>${big(now.sold)}</b></div>`:v.b>=0&&v.y===Math.floor(Y())?`<div class="kv"><small>${_L[1491]}</small><b>${big(rweek(v))}</b></div>`:''}</div>
 <div class="opt"><h3>${_L[804]} <span>${Cap(cname(C[v.ci]))}</span></h3><div class="chips sw">${C.map((c,i)=>`<button data-a="vcol" data-v="${i}" style="background:${c}" aria-label="${cname(c)}" title="${Cap(cname(c))}" aria-pressed="${!v.all&&i===v.ci}"></button>`).join('')}</div>${C.length>1&&W3?`<div><button class="g" data-a="vall" aria-pressed="${!!v.all}">${v.all?_L[1492]:_L[1493]}</button></div>`:''}</div>
 <div><h3 style="margin-bottom:8px">${_L[1502]}</h3><div class="sum tx">${CAT.map(c=>row(P[c].n,(P[c].i[d[c]]||P[c].i.at(-1))[0]+(c==='form'&&d.fg?(_L[1494]+" ")+(d.fg+1)+'.0':''))).join('')}${dcams(d).length?row(_L[1495],dcams(d).map(c=>CI(c)[1]).join(', ')):''}${d.ex.length?row(_L[518],d.ex.map(e=>X.find(x=>x[0]===e)[1]).join(', ')):''}${v.me&&osUse(d)?row(_L[528],esc(S.os.n)):''}</div></div>
 <div id="check"><h3>${_L[1503]}</h3>${AT.map(([k,n])=>`<div class="at"><span>${n}</span><div class="bar"><i style="width:${a[k]}%;${a[k]<38?'background:var(--bad)':''}"></i><u style="left:${b?b[k]:50}%"></u></div><b class="num">${Math.round(a[k])}</b></div>`).join('')}<p class="dim" style="font-size:14px">${b?(_L[1496]+" ")+esc(mine.name)+'.':_L[1497]}</p></div>
 <div class="row">${v.me?`<button class="b" data-a="stat" data-v="${v.id}">${_L[644]}</button><button class="g" data-a="vtpl">${_L[1498]}</button>${ring?`<button class="g" data-a="pring" data-v="${v.id}:ring">${_L[51]}</button>`:''}`:v.b>=0?`${v.y>2005?("<button class=\"g\" data-a=\"vyear\" data-v=\"-1\">"+_L[1499]+"</button>"):''}${v.y<Math.floor(Y())?("<button class=\"g\" data-a=\"vyear\" data-v=\"1\">"+_L[1500]+"</button>"):''}`:''}</div></div>`)}
Object.assign(A,{see:v=>{const p=vfind(v);if(!p)return toast(_L[1504]);const from=tab==='show'?VW.from:tab;if($('dlg').open)shut();VW={...p,ci:0,all:0,from};tab='show';pop=true;top_();W3?.zoom0();W3?.sync('show');W3?.view('f');draw();return 1},
 vcol:v=>{VW.ci=+v;VW.all=0},vall:()=>{VW.all=VW.all?0:1;if(W3?.v==='i')W3.view('f');W3?.zoom0()},vback:()=>{tab=VW.from==='show'?'markt':VW.from;VW=null},vyear:v=>{const p=rivPhones(VW.b,VW.y+ +v)[VW.t];VW={...p,ci:0,all:VW.all,from:VW.from}},
 vtpl:()=>{keep();const d=dsn(VW.d);S.d={...S.d,...JSON.parse(JSON.stringify(d))};const n=VW.name;VW=null;tab='werk';part='teile';toast(n+(" "+_L[1505]))}});

/* ---------- Endlose Ziele ---------- */
const EG=[n=>[(_L[1506]+" ")+big(2e8*3**n)+(" "+_L[783]),S.units>=2e8*3**n,5e8*2**n],n=>[(_L[1507]+" ")+(80+n*40)+(" "+_L[1508]),S.nres>=80+n*40,2e8*2**n],n=>[(_L[1509]+" ")+Math.min(60,20+n*4)+(" "+_L[1510]+" ")+(2012+n*8)+(" "+_L[1511]),S.ms>=Math.min(.6,.2+n*.04)&&Y()>=2012+n*8,4e8*2**n]];
const egoals=()=>EG.map((f,i)=>f(S.eg[i]||0));
function egWeek(){EG.forEach((f,i)=>{const[t,ok1,m]=f(S.eg[i]||0);if(ok1){S.eg[i]=(S.eg[i]||0)+1;S.cash+=m;S.brand=clamp(S.brand+2,1,100);toast((_L[434]+" ")+t+' (+'+eur(m)+')');news((_L[434]+" ")+t)}})}

/* ---------- Veralten ---------- */
/* Teile ab 4 Jahren nach ihrer Zeit „in die Jahre gekommen“, ab 7 Jahren veraltet. Extras und Kameras ab 9 Jahren. */
const OLD=['',_L[1512],_L[1513]],ost=e=>{const a=Y()-e;return a>=7?2:a>=4?1:0},xold=e=>Y()>e+9;
const oldn=d=>CAT.filter(c=>ost(era(d,c))===2),pst=d=>{const a=Y()-avgE(d),n=oldn(d).length;return a>=6.5||n>4?2:a>=4||n>1?1:0},ofac=d=>[1,.82,.5][pst(d)];
const olb=d=>{const k=pst(d);return k?`<span class="lnb old${k}">${Cap(OLD[k])}</span>`:''},olt=e=>ost(e)?` · <span class="${ost(e)>1?'bad':''}">${OLD[ost(e)]}</span>`:'';
const osOld=()=>osOn()&&S.os.ly&&Y()-S.os.ly>3;
function oldWeek(){for(const p of act()){const k=pst(p.d);if(k>(p.ost||0)){news(k>1?p.name+(" "+_L[1514]):p.name+(" "+_L[1515]));toast(p.name+(" "+_L[1516]+" ")+OLD[k])}p.ost=k;if(k>1)S.brand=clamp(S.brand-.05,1,100)}
 if(osOn()){S.os.ly??=Y();if(osOld()&&!S.os.om){S.os.om=1;news(S.os.n+(" "+_L[1517]));toast(S.os.n+(" "+_L[1518]))}}}
Object.assign(A,{succ:v=>{const p=ph(v);keep();S.d={...S.d,...JSON.parse(JSON.stringify(dsn(p.d)))};S.d.line=p.d.line;tab='werk';part='tech';if($('dlg').open)shut();for(const c of CAT)if(c!=='form')S.d[c]=Math.max(S.d[c],S.lv[c]);S.d.cols=p.d.cols;W3?.view('f');toast(_L[1519]);draw();return 1}});

/* ---------- Konkurrenz-Handy beim Designen ---------- */
let rsel=null,rhid=0;try{rhid=+localStorage.getItem('hb_rhid')||0}catch{}
function rlist(){const o=[0,1,2,3].sort((a,b)=>(S.rs[b]||0)-(S.rs[a]||0));return[...friends().flatMap(f=>f.l),...o.flatMap(i=>rivPhones(i))]}
function rcard(){const e=$('rival'),on=tab==='werk'&&S.started;e.hidden=!on;if(!on)return;
 if(rhid)morph(e,("<button class=\"rt\" data-a=\"rhide\">"+_L[1520]+"</button>"));
 else{const l=rlist();let p=l.find(q=>q.id===rsel);if(!p){const r=l.filter(q=>q.b>=0);p=r[Math.min(2,S.d.line>2?0:S.d.line??1)]||l[0]}rsel=p.id;const a=attrs(S.d),b=attrs(p.d),w=AT.filter(([k])=>a[k]>=b[k]).length;
  morph(e,`<div class="rc"><button class="ri" data-a="see" data-v="${esc(p.id)}" aria-label="${esc(p.name)} ${_L[1521]}">${mini(p)}</button><div><small>${_L[1522]} ${esc(p.co)}</small><b>${esc(p.name)}</b><small>${nf(p.price)} ${_L[1523]} ${nf(p.rate??rateOf(p.d),1)}</small><small class="${w>3?'good':'bad'}">${_L[1524]} ${w} ${_L[1525]}</small></div><div class="rb"><button data-a="rnext" data-v="-1" aria-label="${_L[1526]}">‹</button><button data-a="rnext" data-v="1" aria-label="${_L[1527]}">›</button><button data-a="rhide" aria-label="${_L[1528]}">×</button></div></div>`)}
 document.documentElement.style.setProperty('--rh',(e.offsetHeight*(+getComputedStyle(document.documentElement).getPropertyValue('--z')||1)+6)+'px')}
Object.assign(A,{rnext:v=>{const l=rlist(),i=l.findIndex(q=>q.id===rsel);rsel=l[(i+ +v+l.length)%l.length].id},rhide:()=>{rhid=rhid?0:1;try{localStorage.setItem('hb_rhid',rhid)}catch{}}});
