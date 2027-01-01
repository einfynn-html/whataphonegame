/* Endlose Technik, Zusatzkameras, eigene Reihen, Handys der Konkurrenz und die Handy-Ansicht */

/* ---------- Endlose Technik ---------- */
/* Namen nach dem Ende der festen Liste, danach wird durchnummeriert */
const GN={form:[],display:[_L[1433],_L[1434],_L[1435]],chip:[_L[1436],_L[1437],_L[1438]],camera:[_L[1439],_L[1440],_L[1441]],battery:[_L[1442],_L[1443],_L[1444]],soft:[_L[1445],_L[1446],_L[1447]],material:[_L[1448],_L[1449],_L[1450]]};
const P0=Object.fromEntries(CAT.map(c=>[c,P[c].i.length]));
function gen(c){const l=P[c].i,k=l.length-P0[c],z=l[P0[c]-1],q=GN[c],y=l.at(-1)[1]+4,w=v=>1+.11*(v-2005);l.push([c==='form'?(_L[1451]+" ")+(k+2)+'.0':k<q.length?q[k]:q.at(-1)+' '+(k-q.length+2),y,Math.round(z[2]*w(y)/w(z[1]))])}
/* Es gibt immer mindestens vier weitere Stufen, egal wie weit man ist */
/* Neue Elemente nach dem Ende der festen Listen: erst eigene Ideen, danach laufend nummerierte Nachfolger */
const NX=[[2012,_L[1452]],[2013,_L[1453]],[2020,_L[1454]],[2021,_L[1455]],[2022,_L[1456]],[2023,_L[1457]],[2025,_L[1458]],[2026,_L[1459]],[2027,_L[1460]],[2028,_L[1461]],[2029,_L[1462]],[2030,_L[1463]],[2032,_L[1464]],[2034,_L[1465]]],
 NF=[[2024,_L[1466],_L[1467]],[2025,_L[1468],_L[1469]],[2026,_L[1470],_L[1471]],[2027,_L[1472],_L[1473]],[2028,_L[1474],_L[1475]],[2029,_L[1476],_L[1477]],[2030,_L[1478],_L[1479]],[2031,_L[1480],_L[1481]],[2032,_L[1482],_L[1483]],[2033,_L[1484],_L[1485]],[2034,_L[1486],_L[1487]],[2035,_L[1488],_L[1489]]],
 NC=[[2034,_L[1490],_L[1491]],[2036,_L[1492],_L[1493]],[2038,_L[1494],_L[1495]],[2040,_L[1496],_L[1497]],[2042,_L[1498],_L[1499]]],
 NM=[[2017,_L[1500],0,.2],[2018,_L[1501],4,1.6],[2019,_L[1502],2,1.2],[2020,_L[1503],9,.9],[2021,_L[1504],3,2],[2022,_L[1505],11,1.9],[2024,_L[1506],9,1],[2025,_L[1507],10,2.8],[2026,_L[1508],14,1.5],[2028,_L[1509],4,3],[2029,_L[1510],5,2.4],[2031,_L[1511],12,2.6],[2033,_L[1512],13,2.9]];
const X0=X.length,OF0=OF.length,C0=16,M0=FIN.length,yw=e=>1+.11*(e-2005),sgv=(k,m)=>SEG.map((_,s)=>(k*7+s*5+k*s*3)%(m+1));
/* Liefert zum k-ten neuen Element Jahr, Name und Listeneintrag */
const nth_=(l,k,step)=>{const q=l[k%l.length],n=k/l.length|0;return{e:n?l.at(-1)[0]+(k-l.length+1)*step:q[0],n:q[1]+(n?' '+(n+1):''),q}};
const mbase=i=>i<M0?i:NM[(i-M0)%NM.length][2];
function grow_(y=Y()){for(const c of CAT){let n=0;while(n++<400&&(P[c].i.length<S.lv[c]+5||P[c].i.at(-1)[1]<y+9))gen(c)}
 const go=(arr,b,l,st,mk)=>{for(let k=arr.length-b;k<900;k++){const z=nth_(l,k,st);if(k>=l.length&&z.e>y+6)break;arr.push(mk(z,k))}};
 go(X,X0,NX,1.4,(z,k)=>['n'+k,z.n,z.e,Math.round(5*yw(z.e)),sgv(k+2,6)]);go(OF,OF0,NF,1,(z,k)=>['n'+k,z.n,z.e,sgv(k+1,5),z.q[2]]);
 go(CAMS,C0,NC,2,(z,k)=>['n'+k,z.n,z.e,Math.round(18*yw(z.e)),sgv(k+4,7),[.85+(k%5)*.09,['#0f3f7a','#7a1f3a','#1f7a5a','#5a1f7a','#7a5a0f','#0f6f7a'][k%6],['#c9cdd6','#ffb52e','','#9feaf2'][k%4]],z.q[2]]);
 for(let k=FIN.length-M0;k<900;k++){const z=nth_(NM,k,1.6);if(k>=NM.length&&z.e>y+6)break;FIN.push([z.n,z.q[3]]);ME.push(z.e)}}
const near_=e=>e<=Y()+4,xfade=e=>{const a=Y()-e;return a<=9?1:a<=14?.5:a<=20?.2:0};
/* Jedes Jahr sagt das Labor, was neu möglich ist */
function newsNew(){const y=Math.floor(Y()),f=e=>Math.floor(e)===y,l=[...X.filter(x=>f(x[2])).map(x=>x[1]),...CAMS.filter(c=>f(c[2])).map(c=>c[1]),...FIN.filter((_,i)=>f(ME[i])).map(m=>m[0]),...(osOn()?OF.filter(q=>f(q[2])).map(q=>(_L[404]+" ")+q[1]):[])];if(l.length){news((_L[1513]+" ")+l.join(', ')+'.');toast((_L[1513]+" ")+l.slice(0,3).join(', '))}}
/* Funktionen des Systems altern: ab 4 Jahren, ab 6 Jahren veraltet. Ein Update frischt sie auf. */
const fst=id=>{const a=Y()-(S.fy[id]??Y());return a>=6?2:a>=4?1:0},fwt=id=>[1,.65,.25][fst(id)],oldF=(k=1)=>S.of.filter(f=>f!=='core'&&fst(f)>=k),updF=()=>oldF().filter(f=>!(S.os.nx||[]).includes(f));
function fyFix(){for(const f of S.of)S.fy[f]??=Math.min(Y(),S.os.ly||Y())}
/* Nach der letzten Bauform wird die Bauweise aller Formen moderner */
const fgen=()=>Math.max(0,S.lv.form-P0.form+1);

/* Dauer-Forschung: beliebig oft, jede Stufe bringt ein kleines Plus für immer */
const INF=[['prod',_L[1514],_L[1515]],['tempo',_L[1516],_L[1517]],['test',_L[1518],_L[1519]],['perf',_L[1520],_L[1521]],['cam',_L[1522],_L[1523]],['batt',_L[1524],_L[1525]],['style',_L[1526],_L[1527]],['qual',_L[1528],_L[1529]],['ruhm',_L[1530],_L[1531]]];
const inf=k=>S.inf[k]||0,devs=()=>fac(pow(1))*(1+.04*inf('tempo'));
const infSum=()=>['perf','cam','batt','style','qual'].reduce((a,k)=>a+inf(k),0);

/* ---------- Zusatzkameras: id, Name, Jahr, Kosten, Plus je Gruppe, Aussehen [Radius, Glas, Ring], Erklärung ---------- */
const CAMS=[['macro',_L[1532],2006,2,[1,2,0,2,0],[.72,'#27402a',''],_L[1533]],['weit',_L[1534],2007,3,[2,3,1,2,1],[1.1,'#1b3a78',''],_L[1535]],['zoom',_L[1536],2008,4,[2,3,1,2,1],[1,'#3a1f5c',''],_L[1537]],['nacht',_L[1538],2010,5,[4,1,1,2,0],[1.15,'#0c4a3a',''],_L[1539]],['mono',_L[1540],2011,4,[1,0,2,2,2],[.95,'#55585f',''],_L[1541]],['tief',_L[1542],2013,5,[4,3,0,1,1],[.85,'#5c2340',''],_L[1543]],['slow',_L[1544],2014,6,[5,2,0,3,0],[.95,'#1c5a1e','#58b368'],_L[1545]],['d360','360-Grad-Kamera',2016,9,[4,2,1,4,0],[1.2,'#101c40','#c9cdd6'],_L[1546]],['tele',_L[1547],2018,13,[2,3,2,5,1],[1.1,'#401a10',''],_L[1548]],['lidar','3D-Scanner',2019,10,[1,1,4,5,0],[.75,'#2a0508','#15161a'],_L[1549]],['therm',_L[1550],2020,15,[0,2,5,4,1],[.95,'#c77a12','#d9a441'],_L[1551]],['mikro',_L[1552],2021,11,[3,2,1,4,0],[.85,'#14333a','#f4f4f2'],_L[1553]],['stern',_L[1554],2022,16,[3,1,0,6,1],[1.25,'#1e0f4a',''],_L[1555]],['unter',_L[1556],2024,17,[4,5,0,2,0],[1,'#0a5a78','#ffd21f'],_L[1557]],['holo',_L[1558],2028,28,[5,3,3,6,1],[1.1,'#0fb6c9','#9feaf2'],_L[1559]],['quant',_L[1441],2032,42,[3,3,5,8,2],[1.1,'#7a2fff','#c9b3ff'],_L[1560]]];
const CMAX=6,CI=id=>CAMS.find(c=>c[0]===id),dcams=d=>d.camera>0?(d.cams||[]).filter(CI):[];
/* Anordnung für beliebig viele Linsen. Jede Linse: x, y, Radius, Art */
function camGrid(d,n){const ids=dcams(d),t=[...Array(n).fill(''),...ids],N=t.length,r0=(d.camera>4?13:11.5)*(N>6?.82:N>4?.9:1),g=r0*2+6,L=[],rad=k=>r0*(k?Math.min(1.12,CI(k)[5][0]):1);let w,h,e,f;
 if(d.cam===3){const R=Math.max(r0*1.45,N*g/6.283),q=R+r0+7;w=h=q*2;e=q;t.forEach((k,i)=>{const a=i/N*6.283-1.57;L.push([q+Math.cos(a)*R,q+Math.sin(a)*R,rad(k),k])});f=[q,q]}
 else{const c=d.cam===0?(N>4?2:1):d.cam===1?Math.ceil(Math.sqrt(N)):Math.min(5,N>5?Math.ceil(N/2):N),rw=Math.ceil(N/c);t.forEach((k,i)=>L.push([r0+6+(i%c)*g,r0+6+(i/c|0)*g,rad(k),k]));w=c*g+6;h=rw*g+6;e=Math.min(w,h)/(d.cam===1?4:2.2);const fr=c*rw-N;if(fr)f=[r0+6+(c-1)*g,r0+6+(rw-1)*g];else if(d.cam===2){f=[w+4,h/2];w+=15}else{f=[w/2,h+3];h+=14}}
 const k=Math.min(1,(d.form===5?94:116)/w,172/h);return{w:w*k,h:h*k,e:e*k,L:L.map(l=>[l[0]*k,l[1]*k,l[2]*k,l[3]]),f:f&&f.map(v=>v*k)}}
function vCams(){const d=S.d,on=dcams(d);return tech('camera')+(d.camera<1?("<p>"+_L[1561]+"</p>"):`<div class="opt"><h3>${_L[742]} <span>${on.length} ${_L[566]} ${CMAX}</span></h3><div class="chips">${[...CAMS].sort((a,b)=>b[2]-a[2]).map(c=>S.km.includes(c[0])?`<button data-a="xcam" data-v="${c[0]}" aria-pressed="${on.includes(c[0])}">${c[1]}<small>${c[6]} · ${xold(c[2])?(_L[518]+" "):''}${nf(age(c[3],c[2]),2)} €</small></button>`:c[2]<=Y()+4?`<button class="lock" data-a="rq" data-v="k:${c[0]}">${c[1]}<small>${S.res.some(r=>r.id==='k:'+c[0])?_L[483]:(_L[484]+" ")+pc_(node('k:'+c[0]))+(" "+_L[485])}</small></button>`:'').join('')}</div></div>${d.form===1?'':ch('cam',_L[278],CAM)}<div><button class="g" data-a="camod">${_L[1562]}</button></div>`)}

/* ---------- Eigene Reihen ---------- */
/* q = Preisklasse 0 (sehr günstig) bis 100 (Luxus), f = Zielgruppe oder -1 */
const LI=d=>LINES[d.line??1]||LINES[1],QN=q=>q<20?_L[1563]:q<42?_L[1564]:q<62?_L[1138]:q<82?_L[1565]:_L[1566];
const lrow=l=>{const q=l.q/100,m=(a,b)=>a+(b-a)*q;return[l.n,(l.f<0?_L[1567]:(_L[925]+" ")+SEG[l.f].n)+', '+QN(l.q).toLowerCase(),m(.55,1.9),m(.68,1.35),m(.88,1.08),m(.8,1.42),m(41,56),l.f]};
const mkLines=()=>{LINES.length=3;for(const l of S.lns)LINES.push(lrow(l))};
const lbg=i=>{const c=S.lns[i-3]?.c;return c?`style="background:${c};color:${hsl(c)[2]>.55?'#15171c':'#fff'}"`:''};
let LE=null;
function dLine(){const e=LE,r=lrow(e),p=v=>(v>=1?'+ ':'− ')+Math.round(Math.abs(v-1)*100)+' %',used=e.i>=0&&[S.proj,...S.phones].some(x=>x&&(x.d.line??1)===e.i+3);
 open_(`<h2>${e.i<0?_L[1568]:_L[1569]}</h2><div class="opt"><h3><label for="lnn">${_L[1576]}</label></h3><input type="text" id="lnn" data-i="lnn" value="${esc(e.n)}" placeholder="${_L[1577]}" autocomplete="off"></div>
 <div class="opt"><h3>${_L[217]}</h3><div class="chips sw">${COL.map(([h,n])=>`<button data-a="lnset" data-k="c" data-v="${h}" style="background:${h}" aria-label="${n}" aria-pressed="${h===e.c}"></button>`).join('')}<label>${_L[444]}<input type="color" id="lnc" data-i="lnc" value="${e.c}"></label></div></div>
 <div class="opt"><h3><label for="lnq">${_L[1578]}</label><b id="lnqt">${QN(e.q)}</b></h3><input type="range" id="lnq" data-i="lnq" min="0" max="100" step="5" value="${e.q}"></div>
 <div class="opt"><h3>${_L[1579]}</h3><div class="chips">${[_L[1570],...SEG.map(s=>s.n)].map((n,i)=>`<button data-a="lnset" data-k="f" data-v="${i-1}" aria-pressed="${e.f===i-1}">${n}</button>`).join('')}</div></div>
 <div class="sum"><span>${_L[1580]}</span><b>${p(r[5])}</b><span>${_L[1581]}</span><b>${p(r[2])}</b><span>${_L[1582]}</span><b>${p(r[3])}</b><span>${_L[1583]}</span><b>${p(r[4])}</b>${e.f<0?'':`<span>${_L[1571]} ${SEG[e.f].n}</span><b class="good">${_L[1572]}</b><span>${_L[1573]}</span><b>${_L[1574]}</b>`}</div>
 <div class="row sp"><button class="g" data-a="lnback">${_L[958]}</button>${e.i>=0&&!used?("<button class=\"g\" data-a=\"lndel\">"+_L[477]+"</button>"):''}<button class="b" data-a="lnok">${e.i<0?_L[1575]:_L[481]}</button></div>`,'line')}
const lineSec=()=>`<div class="sec"><h2>${_L[1587]}</h2>${S.lns.length?`<div>${S.lns.map((l,i)=>{const q=S.phones.filter(p=>p.d.line===i+3);return`<div class="who"><span><span class="lnb" ${lbg(i+3)}>${esc(l.n)}</span><br><small class="dim">${lrow(l)[1]} · ${q.length} ${q.length===1?_L[790]:_L[791]}, ${big(q.reduce((a,p)=>a+p.sold,0))} ${_L[682]}</small></span><button class="g" data-a="lnedit" data-v="${i}">${_L[1584]}</button></div>`}).join('')}</div>`:("<p>"+_L[1585]+"</p>")}${S.lns.length<6?("<div><button class=\"g\" data-a=\"lnnew\">"+_L[1586]+"</button></div>"):''}</div>`;
const lnBack=()=>{LE=null;if(L&&L.cols&&L.b===undefined){dDev()}else shut();return 1};
Object.assign(A,{lnnew:()=>{LE={i:-1,n:'',c:'#7a3fd0',q:50,f:-1};dLine();return 1},lnedit:v=>{LE={i:+v,...S.lns[v]};dLine();return 1},lnset:(v,e)=>{const k=e.dataset.k;LE[k]=k==='f'?+v:v;dLine();return 1},lnback:lnBack,
 lnok:()=>{const{i,...l}=LE;l.n=l.n.trim();if(!l.n){toast(_L[1588]);return 1}if(LINES.some((q,k)=>k!==i+3&&q[0].toLowerCase()===l.n.toLowerCase())){toast(_L[1589]);return 1}if(i<0){S.lns.push(l);if(L)L.line=S.lns.length+2}else S.lns[i]=l;mkLines();if(L&&i<0)L.name=lname();toast((_L[1590]+" ")+l.n+(i<0?(" "+_L[1591]):(" "+_L[975])));save();lnBack();draw();return 1},
 lndel:()=>{const i=LE.i;S.lns.splice(i,1);for(const x of[S,S.proj,...S.phones])if(x&&x.d.line>i+3)x.d.line--;if(S.d.line>=S.lns.length+3)S.d.line=1;mkLines();save();shut();LE=null;draw();return 1},
 xcam:v=>{keep();const c=S.d.cams||[];if(!c.includes(v)&&dcams(S.d).length>=CMAX)return toast((_L[1592]+" ")+CMAX+(" "+_L[1593]));S.d.cams=c.includes(v)?c.filter(q=>q!==v):[...c,v];if(W3&&(W3.side!=='b'||W3.v==='i'))W3.view('b');W3?.pulse('camera')},
 camod:()=>{part='teile';ptc='camera';W3?.view('b')}});
Object.assign(XI,{lnn:v=>{LE.n=v},lnq:v=>{LE.q=+v;dLine()},lnc:v=>{LE.c=v}});

/* ---------- Konkurrenz ---------- */
/* Grundstärke steigt jede Woche. Wer viel Marktanteil hat, wird härter angegriffen. */
const RB=[{s:[_L[1594],_L[1595],_L[1596]],l:3,c:['#ff6fae','#ffd21f','#1fa35c','#1f6fe5','#7a3fd0'],p:[1,3,4,5]},{s:[_L[1597],_L[1598],_L[1599]],l:5,c:['#1f6fe5','#9aa0a8','#f4f4f2','#1fa35c'],p:[0,0,2,0]},{s:[_L[1600],_L[1601],_L[1602]],l:1,c:['#17181c','#7a3fd0','#f4f4f2','#ff8a1f','#9aa0a8'],p:[0,6,1,0]},{s:[_L[1603],_L[1604],_L[1605]],l:2,c:['#17181c','#9aa0a8','#f4f1ea','#3b4a63'],p:[0,0,0,2]}];
/* Anfangs noch zahm, ab Mitte 2007 holen die Marken kräftig auf */
const rbase=()=>{const x=Y()-2005;return Math.min(44,x<2.5?x*4:10+(x-2.5)*9)};
const rstr=i=>S.riv[i]+S.rv[i]+rbase()+(S.rb&&S.rb.i===i&&S.rb.w>S.w?8:0)-(S.cmp&&S.cmp.i===i&&S.cmp.w>S.w?6:0),rlev=i=>Math.max(1,Math.round(12+rstr(i)));
function rivWeek(){const g=clamp((S.ms-.13)*7,-.7,2)+.1;S.rv=S.rv.map((v,i)=>v+g/48*(.7+.6*((i*7+(S.w/48|0)*3)%5)/4));if(S.rb&&S.rb.w<=S.w)S.rb=null;
 if(!S.rb&&S.ms>.01&&S.w%4===0&&Math.random()<.12+S.ms*.3){const i=Math.random()*4|0,t=Math.random()*3|0;S.rb={i,w:S.w+8+(Math.random()*6|0)};const q=rivPhones(i)[t];news([RIV[i].n+(" "+_L[1606]+" ")+q.name+(" "+_L[1607]),RIV[i].n+(" "+_L[1608]+" ")+q.name+'.',RIV[i].n+(" "+_L[1609]+" ")+q.name+(" "+_L[1610])][t]);toast(RIV[i].n+(" "+_L[1611]))}}
const rcache=new Map;
/* Handys der Marken: aus Marke und Jahr berechnet, darum bei jedem Laden gleich */
function rivPhones(i,y=Math.floor(Y())){const id=i+'-'+y;if(rcache.has(id))return rcache.get(id);const B=RB[i],grow=P.chip.i.at(-1)[1]<y+3;if(grow)grow_(y);let z=(i+1)*7919+y*104729;const rn=()=>(z=z*16807%2147483647)/2147483647,lvl=(c,o)=>{let k=0;P[c].i.forEach((q,j)=>{if(q[1]<=y+o)k=j});return k};
 const out=[1.6,-.2,-3].map((o,t)=>{const fl=lvl('form',o-(i===3?2:0)),form=t===0&&y>=2026&&y%2?5:Math.min(y>2034?[4,6][rn()*2|0]:6,fl===5?4:fl),col=B.c[(y+t*2)%B.c.length],cols=B.c.filter(c=>c!==col).slice(0,[3,4,2][t]),m=Math.min(14,[0,1,3,5,7,3,6][Math.min(6,lvl('material',o))]+(i===2&&t===0?1:0));
  const d={...fresh().d,form,display:Math.max(MINDISP[form],lvl('display',o)),chip:lvl('chip',o+(i===2?1:0)),camera:lvl('camera',o+(i===0?1:0)),battery:lvl('battery',o+(i===1?1.5:0)),soft:lvl('soft',o+(i===3?1:0)),material:lvl('material',o),ex:X.filter(x=>x[2]<=y+o-1&&x[2]>y-13).map(x=>x[0]).filter((x,k)=>x!=='stift'&&x!=='sos'&&(rn()<.6||k<2)),size:t===2?0:t?1:2,col,cols,frame:rn()<.5?'#17181c':rn()<.6?'#aeb3bd':mix(col,'#000000',.35),pat:t?B.p[(y+t)%4]:0,pc:mix(col,hsl(col)[2]>.5?'#000000':'#ffffff',.3),r:[34,16,24,10][i]+(rn()*6|0),cam:(i+t+y)%4,wall:(i*2+t+y)%9,lt:0,sym:B.l,txt:RIV[i].n,ls:45,nm:1,co:RIV[i].n,line:t,fg:Math.max(0,fl-6),cams:CAMS.filter(c=>c[2]<=y+o-1).map(c=>c[0]).filter(()=>rn()<.5).slice(-[3,2,1][t]),p:{back:{m},frame:{m:m>2?(i===2?3:4):1},camera:{x:[0,50,0,100][i]},keys:{s:[1,0,2,0][i]},nav:{s:[3,0,1,2][i]},fcam:{s:[0,1,0,2][i]},display:{b:20+t*25}}};
  return{id:'r'+id+'-'+t,name:B.s[t]+' '+(y-2004),d,co:RIV[i].n,b:i,y,price:Math.max(9,Math.round([1.3,1,.62][t]*120*(1+.11*(y-2005))*(.92+rn()*.16)/10)*10-1),one:1,t}});
 rcache.set(id,out);if(rcache.size>60)rcache.delete(rcache.keys().next().value);return out}
/* Tester vergleichen mit dem, was die Konkurrenz gerade bietet */
const rcomp=()=>clamp(([0,1,2,3].reduce((a,i)=>a+rstr(i),0)/4-8)*.03,0,2);
const rateOf=d=>{const a=attrs(d);return clamp(Math.round((5.6-rcomp()*.4+(AT.reduce((s,[k])=>s+a[k],0)/7+d.ex.length*.8-LI(d)[6])/10)*10)/10,1,10)};
const rweek=p=>Math.round((S.rs[p.b]||0)*world()/48*[.27,.48,.25][p.t]);
/* Handys von Freunden: nur geprüfte Werte aus fremden Daten übernehmen */
const HEX=/^#[0-9a-f]{6}$/i;
function cleanD(o){if(!o||typeof o!=='object')return null;const n=(v,a,b,d=0)=>Math.round(num(v,a,b,d)),h=(v,d)=>HEX.test(v)?String(v):d,d={form:n(o.form,0,6),ex:X.map(x=>x[0]).filter(x=>Array.isArray(o.ex)&&o.ex.includes(x)),cams:Array.isArray(o.cams)?[...new Set(o.cams)].filter(c=>typeof c==='string'&&CI(c)).slice(0,CMAX):[],size:n(o.size,0,2,1),col:h(o.col,'#888888'),cols:(Array.isArray(o.cols)?o.cols:[]).filter(c=>HEX.test(c)).slice(0,9).map(String),frame:h(o.frame,'#17181c'),pat:n(o.pat,0,10),pc:h(o.pc,'#ffd21f'),r:n(o.r,3,60,22),cam:n(o.cam,0,3),wall:n(o.wall,0,8),lt:n(o.lt,0,3),sym:n(o.sym,0,5),img:-1,txt:str(o.txt,400),tf:n(o.tf,0,4),lc:h(o.lc,0),ls:n(o.ls,0,100,60),ly:n(o.ly,0,100,50),lr:o.lr?1:0,nm:o.nm?1:0,fg:n(o.fg,0,300),line:n(o.line,0,2,1),p:{}};
 if(d.lt===1)d.lt=3;for(const c of CAT)if(c!=='form')d[c]=n(o[c],0,300);d.display=Math.max(d.display,MINDISP[d.form]);const Q=[...PT.flatMap(p=>p[4]),['logo.x','','r',0,100],['logo.a','','r',-180,180],['logo.m','','s',[0,1,2,3,4]]],I=o.p&&typeof o.p==='object'?o.p:{};
 for(const[k,,t,a,b]of Q){const[u,w]=k.split('.');if(!w||t==='i')continue;const v=Object.hasOwn(I,u)&&I[u]&&typeof I[u]==='object'&&Object.hasOwn(I[u],w)?I[u][w]:undefined;if(v===undefined||v===null)continue;const r=t==='c'?h(v,0):t==='m'?n(v,0,FIN.length-1):t==='r'?n(v,a,b,a):t==='s'?n(v,0,a.length-1):t==='o'?(v?1:0):str(v,400);if(r!==0||t!=='c')(d.p[u]??={})[w]=r}
 return d}
const lvCap=d=>{let m=0;for(const c of CAT)if(c!=='form')m=Math.max(m,d[c]);let k=0;for(const c of CAT)if(c!=='form')while(P[c].i.length<=d[c]&&k++<2200)gen(c);let j=0;while(P.form.i.length<=6+(d.fg||0)&&j++<320)gen('form');return d};
const friends=()=>(MP?.foes()||[]).map((f,k)=>({n:f.n,c:f.c,l:f.ph.filter(h=>h.d).map(h=>({id:'f'+f.p.pid+'-'+h.i+(f.p.at||''),name:h.n,co:f.n,d:{...lvCap(h.d),co:f.n},price:h.p,rate:h.r,fr:1,one:1}))})).filter(f=>f.l.length);

/* ---------- Handy-Ansicht ---------- */
let VW=null;
const vfind=id=>{if(id[0]==='r'){const[i,y,t]=id.slice(1).split('-').map(Number);return rivPhones(i,y)[t]}if(id[0]==='f')return friends().flatMap(f=>f.l).find(p=>p.id===id);const p=S.phones.find(q=>q.id===+id);return p&&{...p,co:S.name,me:1}};
const ccard=p=>`<button data-a="see" data-v="${esc(p.id)}">${mini(p)}<b>${esc(p.name)}</b><span class="num">${nf(p.price)} €</span>${S.tst[p.id]?`<span class="good">${TS.every(q=>S.tst[p.id][q[0]])?_L[1612]:_L[1613]}</span>`:''}</button>`;
function rivSec(){const F=friends();return`<div class="sec"><h2>${_L[691]}</h2><p class="dim">${_L[1616]}</p>${F.map(f=>`<h3><i class="cd" style="background:${f.c}"></i>${esc(f.n)} <span class="dim" style="font-weight:500">${_L[697]}</span></h3><div class="arch">${f.l.map(ccard).join('')}</div>`).join('')}${RIV.map((r,i)=>`<div class="row sp" style="margin-top:8px"><h3><i class="cd" style="background:${RCOL[i]}"></i>${r.n}</h3><span class="dim">${_L[1615]} ${rlev(i)}${S.rb?.i===i?(" · <b class=\"bad\">"+_L[1614]+"</b>"):''}</span></div><div class="arch">${rivPhones(i).map(ccard).join('')}</div>`).join('')}</div>`}
const vcol=()=>allc(VW.d),vdes=()=>VW.ci?vari(VW.d,vcol()[VW.ci]):VW.d;
function vShow(){const v=VW;if(!v){tab=ltab='markt';return draw()}const d=vdes(),C=vcol(),a=attrs(d),mine=act().length?[...act()].sort((p,q)=>q.rate-p.rate).find(p=>p.id!==v.id):null,b=mine&&attrs(mine.d),now=vfind(v.id)||v;
 if(W3)W3.phone(d);else morph($('flat'),stage(d,v.co));const fl=[0,1,1,0,0,1,0][d.form];
 morph($('tools'),W3?`<div>${[['f',_L[507]],['b',_L[508]],['s',_L[501]],['u',_L[502]],['o',_L[503]],['i',_L[504]]].map(([k,n])=>`<button data-a="view" data-v="${k}" aria-pressed="${'suoi'.includes(k)?W3.v===k:W3.side===k&&!'suoi'.includes(W3.v||'-')}">${n}</button>`).join('')}${fl?`<button data-a="view" data-v="t">${W3.closed?_L[505]:_L[506]}</button>`:''}</div>`:'');
 const row=(n,x)=>`<span>${n}</span><b>${x}</b>`,ring=v.me&&hasTone('ring',v.d.ring);
 morph($('show_'),`<div class="wrap" style="display:grid;gap:22px"><div><button class="lk" data-a="vback">${_L[1315]}</button><div class="row sp"><h2>${esc(v.name)}</h2><span>${v.me||v.b>=0?lb(v.d):''} ${olb(d)}</span></div><p class="dim">${esc(v.co)}${v.b>=0?', '+v.y:v.me?(_L[1617]+" ")+dat(v.w):_L[1618]}</p></div>
 <div class="facts num"><div class="kv"><small>${_L[1629]}</small><b>${nf(now.price)} €</b></div><div class="kv"><small>${_L[649]}</small><b>${nf(v.rate??rateOf(d),1)}</b></div>${v.me?`<div class="kv"><small>${_L[670]}</small><b>${big(now.sold)}</b></div>`:v.b>=0&&v.y===Math.floor(Y())?`<div class="kv"><small>${_L[1619]}</small><b>${big(rweek(v))}</b></div>`:''}</div>
 ${v.me?'':labSec(v)}
 <div class="opt"><h3>${_L[812]} <span>${Cap(cname(C[v.ci]))}</span></h3><div class="chips sw">${C.map((c,i)=>`<button data-a="vcol" data-v="${i}" style="background:${c}" aria-label="${cname(c)}" title="${Cap(cname(c))}" aria-pressed="${!v.all&&i===v.ci}"></button>`).join('')}</div>${C.length>1&&W3?`<div><button class="g" data-a="vall" aria-pressed="${!!v.all}">${v.all?_L[1620]:_L[1621]}</button></div>`:''}</div>
 <div><h3 style="margin-bottom:8px">${_L[1630]}</h3><div class="sum tx">${CAT.map(c=>row(P[c].n,(P[c].i[d[c]]||P[c].i.at(-1))[0]+(c==='form'&&d.fg?(_L[1622]+" ")+(d.fg+1)+'.0':''))).join('')}${dcams(d).length?row(_L[1623],dcams(d).map(c=>CI(c)[1]).join(', ')):''}${d.ex.length?row(_L[519],d.ex.map(e=>X.find(x=>x[0]===e)[1]).join(', ')):''}${v.me&&osUse(d)?row(_L[529],esc(S.os.n)):''}</div></div>
 <div id="check"><h3>${_L[1631]}</h3>${AT.map(([k,n])=>`<div class="at"><span>${n}</span><div class="bar"><i style="width:${a[k]}%;${a[k]<38?'background:var(--bad)':''}"></i><u style="left:${b?b[k]:50}%"></u></div><b class="num">${Math.round(a[k])}</b></div>`).join('')}<p class="dim" style="font-size:14px">${b?(_L[1624]+" ")+esc(mine.name)+'.':_L[1625]}</p></div>
 <div class="row">${v.me?`<button class="b" data-a="stat" data-v="${v.id}">${_L[655]}</button><button class="g" data-a="vtpl">${_L[1626]}</button>${ring?`<button class="g" data-a="pring" data-v="${v.id}:ring">${_L[51]}</button>`:''}`:v.b>=0?`${v.y>2005?("<button class=\"g\" data-a=\"vyear\" data-v=\"-1\">"+_L[1627]+"</button>"):''}${v.y<Math.floor(Y())?("<button class=\"g\" data-a=\"vyear\" data-v=\"1\">"+_L[1628]+"</button>"):''}`:''}</div></div>`)}
Object.assign(A,{see:v=>{const p=vfind(v);if(!p)return toast(_L[1632]);const from=tab==='show'?VW.from:tab;if($('dlg').open)shut();VW={...p,ci:0,all:0,from};tab='show';pop=true;top_();W3?.zoom0();W3?.sync('show');W3?.view('f');draw();return 1},
 vcol:v=>{VW.ci=+v;VW.all=0},vall:()=>{VW.all=VW.all?0:1;if(W3?.v==='i')W3.view('f');W3?.zoom0()},vback:()=>{tab=VW.from==='show'?'markt':VW.from;VW=null},vyear:v=>{const p=rivPhones(VW.b,VW.y+ +v)[VW.t];VW={...p,ci:0,all:VW.all,from:VW.from}},
 vtpl:()=>{keep();const d=dsn(VW.d);S.d={...S.d,...JSON.parse(JSON.stringify(d))};const n=VW.name;VW=null;tab='werk';part='teile';toast(n+(" "+_L[1633]))}});

/* ---------- Testlabor: Handys der Gegner kaufen und prüfen ---------- */
const TS=[['perf',_L[1634],_L[485],'f','chip',0],['disp',_L[248],_L[1635],'f','display',0],['cam',_L[1636],_L[1637],'b','camera',0],['batt',_L[1638],_L[1639],'i','battery',0],['drop',_L[1640],_L[1641],'f','',1],['rep',_L[1642],_L[1643],'i','',1]],TSC={drop:'qual'};
/* Messwerte hängen nur vom Handy ab, darum sind sie jedes Mal gleich */
function mval(d,k){const x=c=>Math.max(0,G_(era(d,c))-2004);return Math.max(.1,k==='perf'?Math.round(900*Math.pow(1.28,x('chip'))):k==='disp'?Math.round(90*Math.pow(1.11,x('display'))*(d.p?.display?.br??100)/100):k==='cam'?Math.round(14+x('camera')*7+dcams(d).length*6):k==='batt'?Math.round((8+x('battery')*1.25+(d.size===2?3:d.size===0?-2:0)-Math.max(0,x('chip')-x('battery')-3)*2)*10)/10:k==='drop'?Math.round((.7+x('material')*.07+(d.form<2?.6:0)-(d.form>4?.4:0)+(d.ex.includes('wasser')?.2:0))*10)/10:Math.round(clamp(9.4-x('form')*.2-(d.form===5?1.5:0)-([5,6,14].includes(d.p?.back?.m)?.8:0),1,10)*10)/10)}
const mtx=(k,v)=>k==='batt'||k==='drop'||k==='rep'?nf(v,1):v>=1e6?big(v):nf(v),tdone=id=>S.tst[id]||null,uprice=v=>Math.max(9,Math.round(v.price||0)),cmpc=()=>adc(1.5),cmpOn=i=>S.cmp&&S.cmp.i===i&&S.cmp.w>S.w;
const mybest=()=>act().length?[...act()].sort((p,q)=>q.rate-p.rate)[0]:null;
/* Was ein Techniker beim Zerlegen lernt: nur bei aktuellen Handys, einmal pro Modell */
const tlearn=v=>{if(v.b>=0&&v.y<Math.floor(Y()))return 1;const c=opens().map(i=>pc_(node(i))).sort((a,b)=>a-b)[0]||20;return Math.max(2,Math.round(c*.08))};
let TR=null;
function labSec(v){const t=tdone(v.id),m=mybest(),run=TR&&TR.id===v.id?TR:null;
 if(!t)return`<div class="sec tlab"><h3>${_L[1644]}</h3><p class="dim">${_L[1645]} ${esc(v.co)}.</p><div><button class="b" data-a="tbuy" ${S.cash<uprice(v)?'disabled':''}>${_L[1646]}${nf(uprice(v))} €)</button></div></div>`;
 const all=TS.every(q=>t[q[0]]),win=m?TS.filter(q=>t[q[0]]&&TSC[q[0]]!==0&&q[0]!=='rep'&&mval(m.d,q[0])>mval(v.d,q[0])*1.05):[],w=m&&all?TS.slice(0,5).map(q=>[q,mval(m.d,q[0])/mval(v.d,q[0])]).sort((a,b)=>b[1]-a[1]):null;
 return`<div class="sec tlab"><div class="row sp"><h3>${_L[1644]}</h3>${all||run?'':("<button class=\"b\" data-a=\"trun\" data-v=\"*\">"+_L[1647]+"</button>")}</div>
 <div class="tt"><div class="th"><span>${_L[1662]}</span><span>${esc(v.name)}</span><span>${m?esc(m.name):''}</span></div>${TS.map(q=>{const k=q[0],on=run&&run.k===k,a=mval(v.d,k),b=m?mval(m.d,k):0;return`<div><span>${q[1]}<small>${q[2]}</small></span>${t[k]&&!on?`<b class="num">${mtx(k,a)}</b>`:on?("<span class=\"tb\" role=\"progressbar\" aria-label=\""+_L[1648]+"\"><i></i></span>"):`<button class="g" data-a="trun" data-v="${k}" ${run?'disabled':''}>${_L[1649]}</button>`}<b class="num ${m&&t[k]?b>a?'good':b<a?'bad':'':'dim'}">${m?mtx(k,b):'–'}</b></div>`}).join('')}</div>
 ${w?`<p>${w[0][1]>1.05?`${_L[1650]} <b>${w[0][0][1]}</b>${_L[1651]} ${esc(m.name)} ${_L[1652]}`:_L[1653]} ${w[4][1]<.95?`${_L[1654]} <b>${w[4][0][1]}</b>.`:''}</p>`:all?("<p class=\"dim\">"+_L[1655]+"</p>"):''}
 ${v.b>=0&&win.length?cmpOn(v.b)?`<p class="good">${_L[1656]} ${esc(v.co)} ${_L[1657]} ${S.cmp.w-S.w} ${_L[1658]}</p>`:`<div><button class="g" data-a="tcmp" ${S.cash<cmpc()||S.cmp&&S.cmp.w>S.w?'disabled':''}>${_L[1659]}${eur(cmpc())})</button><p class="dim" style="margin-top:6px">${_L[1660]} ${esc(v.co)} ${_L[1661]}</p></div>`:''}</div>`}
function trun(v,q){const k=q.shift(),T_=TS.find(x=>x[0]===k);if(!T_)return;TR={id:v.id,k};VW.all=0;if(W3){W3.view(T_[3]);if(T_[4])setTimeout(()=>TR?.k===k&&W3.pulse(T_[4]),T_[3]==='i'?900:300);if(k==='drop')W3.fall()}if(k==='cam')flash_();draw();
 setTimeout(()=>{const t=S.tst[v.id]||(S.tst[v.id]={});if(!t[k]){t[k]=1;if(k==='rep'){const n=tlearn(v);S.rp+=n;toast((_L[1663]+" ")+n+(" "+_L[736]))}}TR=null;save();if(tab==='show'&&VW?.id===v.id){if(q.length)return trun(v,q);if(k==='drop')W3?.view('f')}draw()},k==='drop'?2700:2100)}
function flash_(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const e=document.createElement('div');e.className='blitz';document.body.append(e);setTimeout(()=>e.remove(),900)}
Object.assign(A,{tbuy:()=>{const v=VW,c=uprice(v);if(!v||v.me||S.cash<c||tdone(v.id))return;S.cash-=c;S.tst[v.id]={};const K=Object.keys(S.tst);if(K.length>150)delete S.tst[K[0]];toast(v.name+(" "+_L[1664]))},
 trun:v=>{if(TR||!VW||!tdone(VW.id))return;trun(VW,v==='*'?TS.map(q=>q[0]).filter(k=>!tdone(VW.id)[k]):[v]);return 1},
 tcmp:()=>{const v=VW,c=cmpc();if(!v||!(v.b>=0)||S.cash<c||S.cmp&&S.cmp.w>S.w)return;S.cash-=c;S.cmp={i:v.b,w:S.w+8};news((_L[1665]+" ")+v.name+'.');toast(_L[1666])}});

/* ---------- Endlose Ziele ---------- */
const EG=[n=>[(_L[1667]+" ")+big(2e8*3**n)+(" "+_L[791]),S.units>=2e8*3**n,5e8*2**n],n=>[(_L[1668]+" ")+(80+n*40)+(" "+_L[1669]),S.nres>=80+n*40,2e8*2**n],n=>[(_L[1670]+" ")+Math.min(60,20+n*4)+(" "+_L[1671]+" ")+(2012+n*8)+(" "+_L[1672]),S.ms>=Math.min(.6,.2+n*.04)&&Y()>=2012+n*8,4e8*2**n]];
const egoals=()=>EG.map((f,i)=>f(S.eg[i]||0));
function egWeek(){EG.forEach((f,i)=>{const[t,ok1,m]=f(S.eg[i]||0);if(ok1){S.eg[i]=(S.eg[i]||0)+1;S.cash+=m;S.brand=clamp(S.brand+2,1,100);toast((_L[435]+" ")+t+' (+'+eur(m)+')');news((_L[435]+" ")+t)}})}

/* ---------- Veralten ---------- */
/* Teile ab 4 Jahren nach ihrer Zeit „in die Jahre gekommen“, ab 7 Jahren veraltet. Extras und Kameras ab 9 Jahren. */
const OLD=['',_L[1673],_L[1674]],ost=e=>{const a=Y()-e;return a>=7?2:a>=4?1:0},xold=e=>Y()>e+9;
const oldn=d=>CAT.filter(c=>ost(era(d,c))===2),pst=d=>{const a=Y()-avgE(d),n=oldn(d).length;return a>=6.5||n>4?2:a>=4||n>1?1:0},ofac=d=>[1,.82,.5][pst(d)];
const olb=d=>{const k=pst(d);return k?`<span class="lnb old${k}">${Cap(OLD[k])}</span>`:''},olt=e=>ost(e)?` · <span class="${ost(e)>1?'bad':''}">${OLD[ost(e)]}</span>`:'';
const osOld=()=>osOn()&&(olag()>0||S.os.ly&&Y()-S.os.ly>3);
function oldWeek(){for(const p of act()){const k=pst(p.d);if(k>(p.ost||0)){news(k>1?p.name+(" "+_L[1675]):p.name+(" "+_L[1676]));toast(p.name+(" "+_L[1677]+" ")+OLD[k])}p.ost=k;if(k>1)S.brand=clamp(S.brand-.05,1,100)}
 if(osOn()){S.os.ly??=Y();fyFix();if(olag()&&S.os.gn!==osgM()){S.os.gn=osgM();S.os.om=1;news((_L[1678]+" ")+ogn(osgM())+'. '+S.os.n+(" "+_L[1679]));toast(S.os.n+(" "+_L[1680]+" ")+ogn(osgM())+(" "+_L[891]))}const o=oldF(2);if(osOld()&&!S.os.om){S.os.om=1;news(S.os.n+(" "+_L[1681]));toast(S.os.n+(" "+_L[1682]));if(S.mine&&S.os.u)addMail(pick(NAMES),_L[1683],(_L[1684]+" ")+S.os.n+(" "+_L[1685]),[],0,0)}
  for(const f of o)if(!(S.fn||={})[f]||S.fn[f]<S.fy[f]){S.fn[f]=Y();const n=OF.find(q=>q[0]===f)?.[1];if(n){news((_L[1686]+" ")+n+' in '+S.os.n+(" "+_L[1207]));if(o.length<4)toast(n+(" "+_L[1682]))}}
  if(osOld())S.os.u=Math.round(S.os.u*.994)}}
Object.assign(A,{succ:v=>{const p=ph(v);keep();S.d={...S.d,...JSON.parse(JSON.stringify(dsn(p.d)))};S.d.line=p.d.line;tab='werk';part='tech';if($('dlg').open)shut();for(const c of CAT)if(c!=='form')S.d[c]=Math.max(S.d[c],S.lv[c]);S.d.cols=p.d.cols;W3?.view('f');toast(_L[1687]);draw();return 1}});

/* ---------- Konkurrenz-Handy beim Designen ---------- */
let rsel=null,rhid=0;try{rhid=+localStorage.getItem('hb_rhid')||0}catch{}
function rlist(){const o=[0,1,2,3].sort((a,b)=>(S.rs[b]||0)-(S.rs[a]||0));return[...friends().flatMap(f=>f.l),...o.flatMap(i=>rivPhones(i))]}
function rcard(){const e=$('rival'),on=tab==='werk'&&S.started;e.hidden=!on;if(!on)return;
 if(rhid)morph(e,("<button class=\"rt\" data-a=\"rhide\">"+_L[1688]+"</button>"));
 else{const l=rlist();let p=l.find(q=>q.id===rsel);if(!p){const r=l.filter(q=>q.b>=0);p=r[Math.min(2,S.d.line>2?0:S.d.line??1)]||l[0]}rsel=p.id;const a=attrs(S.d),b=attrs(p.d),w=AT.filter(([k])=>a[k]>=b[k]).length;
  morph(e,`<div class="rc"><button class="ri" data-a="see" data-v="${esc(p.id)}" aria-label="${esc(p.name)} ${_L[1689]}">${mini(p)}</button><div><small>${_L[1690]} ${esc(p.co)}</small><b>${esc(p.name)}</b><small>${nf(p.price)} ${_L[1691]} ${nf(p.rate??rateOf(p.d),1)}</small><small class="${w>3?'good':'bad'}">${_L[1692]} ${w} ${_L[1693]}</small><button class="lk" data-a="see" data-v="${esc(p.id)}">${_L[1694]}</button></div><div class="rb"><button data-a="rnext" data-v="-1" aria-label="${_L[1695]}">‹</button><button data-a="rnext" data-v="1" aria-label="${_L[1696]}">›</button><button data-a="rhide" aria-label="${_L[1697]}">×</button></div></div>`)}
 document.documentElement.style.setProperty('--rh',(e.offsetHeight*(+getComputedStyle(document.documentElement).getPropertyValue('--z')||1)+6)+'px')}
Object.assign(A,{rnext:v=>{const l=rlist(),i=l.findIndex(q=>q.id===rsel);rsel=l[(i+ +v+l.length)%l.length].id},rhide:()=>{rhid=rhid?0:1;try{localStorage.setItem('hb_rhid',rhid)}catch{}}});
