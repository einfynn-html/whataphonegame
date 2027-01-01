/* Trends: kommen, erreichen ihren Höhepunkt und verschwinden. Mit Glück setzt der Spieler selbst einen. */
const AUTOM=[1,2,3,5,7,3,11],PNAME=PT.find(p=>p[0]==='back')[4].find(q=>q[0]==='pat')[3],matOf=d=>{const m=pv(d,'back.m',-1);return m<0?AUTOM[Math.min(6,d.material)]:m};
/* Art: Beschriftung, mögliche Werte zur aktuellen Zeit, Prüfung am Design */
const TK={color:[_L[217],v=>Cap(COL[v][1]),()=>COL.map((_,i)=>i),(d,v)=>allc(d).some(c=>fam(c)===v)],
 pat:[_L[222],v=>PNAME[v],()=>[1,2,3,4,5,6,7,8,9,10],(d,v)=>d.pat===v],
 mat:[_L[218],v=>FIN[v][0],()=>ME.map((e,i)=>[e,i]).filter(q=>q[0]<=Y()+1&&(q[1]<M0||q[0]>Y()-8)).map(q=>q[1]),(d,v)=>matOf(d)===v],
 form:[_L[57],v=>P.form.i[v][0],()=>P.form.i.slice(0,7).map((q,i)=>[q[1],i]).filter(q=>q[0]<=Y()+1&&(q[0]>Y()-12||q[1]>2&&Y()>2024)).map(q=>q[1]),(d,v)=>d.form===v],
 ex:[_L[1411],v=>X[v][1],()=>X.map((q,i)=>[q[2],i]).filter(q=>q[0]<=Y()+1&&q[0]>Y()-14).map(q=>q[1]),(d,v)=>d.ex.includes(X[v][0])],
 size:[_L[261],v=>SIZ[v]+_L[1412],()=>[0,2],(d,v)=>d.size===v]};
const tlab=t=>TK[t.k][0]+': '+TK[t.k][1](t.v),tname=t=>t.n||tlab(t),tfit=(d,t)=>TK[t.k][3](d,t.v);
const tage=t=>clamp((now_()-t.s)/t.len,0,1),tpow=t=>{const a=tage(t);return t.p*(a<.25?.25+a*3:a>.65?Math.max(0,(1-a)/.35):1)},tphase=t=>tage(t)<.25?_L[1413]:tage(t)>.65?_L[1414]:_L[1415];
/* Mehr Nachfrage für passende Handys */
const tboost=d=>Math.min(2.2,1+S.tr.reduce((a,t)=>a+(tfit(d,t)?.28*tpow(t):0),0));
const addTrend=t=>{S.tr.push({i:Math.random().toString(36).slice(2,8),s:now_(),...t});return S.tr.at(-1)};
function tweek(){S.tr=S.tr.filter(t=>{if(tage(t)<1)return true;news((_L[1416]+" ")+tname(t)+(" "+_L[1417]));return false});const n=S.tr.filter(t=>!t.own).length;
 if(n<3&&Math.random()<(n?.07:.4)){const k=pick(Object.keys(TK)),v=pick(TK[k][2]());if(!S.tr.some(t=>t.k===k&&t.v===v)){const t=addTrend({k,v,len:26+Math.random()*36|0,p:.7+Math.random()*.6});news((_L[1418]+" ")+tlab(t)+'.');toast((_L[1418]+" ")+tlab(t))}}
 /* Glückstreffer: ein beliebtes Handy wird von selbst zum Vorbild */
 if(!S.tr.some(t=>t.own))for(const p of act()){if(p.rate<7||now_()-p.w<4)continue;const f=tfeat(p.d);if(f.length&&Math.random()<.0009*(p.rate-6)*(1+S.brand/60)*(p.stock?1:.3))return madeTrend(p,pick(f))}}
/* Womit ein Handy einen Trend setzen könnte */
const tfeat=d=>[...allc(d).map(fam).filter((v,i,a)=>a.indexOf(v)===i).map(v=>['color',v]),d.pat>0&&d.pat<11&&['pat',d.pat],['mat',matOf(d)],['form',d.form],...d.ex.map(e=>['ex',X.findIndex(x=>x[0]===e)]),d.size!==1&&['size',d.size]].filter(Boolean).map(([k,v])=>({k,v})).filter(f=>!S.tr.some(t=>t.k===f.k&&t.v===f.v));
let tnew=null,tsel={};
function madeTrend(p,f){tnew=addTrend({...f,own:1,n:p.name+'-Look',len:44+Math.random()*26|0,p:1.5+Math.random()*.5});S.ntr=(S.ntr||0)+1;S.brand=clamp(S.brand+7,1,100);p.hype=Math.min(.7,p.hype+.2);news(S.name+(" "+_L[1419]+" ")+tlab(tnew)+'.');W3?.snap(p);MP?.push(1);
 if($('dlg').open&&dk!=='trend')return toast(_L[1420]);open_(`${pic(p)}<h2>${_L[1421]}</h2><p>${_L[1422]} <b>${tlab(tnew)}</b>${_L[1423]} ${esc(p.name)}${_L[1424]}</p><div class="opt"><h3><label for="trn">${_L[1425]}</label></h3><input type="text" id="trn" data-i="trn" value="${esc(tnew.n)}" autocomplete="off"></div><button class="b" data-a="shut">${_L[969]}</button>`,'tmade')}
/* Trend selbst anschieben: kostet Geld und braucht Glück */
const tchance=p=>clamp(.05+S.brand/380+(p.rate-5)*.035+S.ms*.35+UP.mkt.v[S.up.mkt]*.5,.03,.65),tprice=()=>Math.round(adc(4)*1.2/500)*500,twait=()=>Math.max(0,(S.tw||0)-now_());
function dTrend(){const A=act();if(!A.length)return open_(`<h2>${_L[1426]}</h2><p>${_L[1427]}</p><button class="b" data-a="shut">${_L[714]}</button>`,'trend');const p=A.find(q=>q.id===tsel.p)||A[0],F=tfeat(p.d),f=F.find(q=>q.k===tsel.k&&q.v===tsel.v)||F[0],c=tprice(),w=twait(),own=S.tr.find(t=>t.own);tsel={p:p.id,...f};
 open_(`<h2>${_L[1426]}</h2><p>${_L[1432]}</p>
 <div class="opt"><h3>${_L[1433]}</h3><div class="chips">${A.map(q=>`<button data-a="tp" data-v="${q.id}" aria-pressed="${q===p}">${esc(q.name)}<small>${_L[685]} ${nf(q.rate,1)}</small></button>`).join('')}</div></div>
 <div class="opt"><h3>${_L[1434]}</h3><div class="chips">${F.map(q=>`<button data-a="tf" data-v="${q.k}:${q.v}" aria-pressed="${q===f}">${tlab(q)}</button>`).join('')||("<p>"+_L[1428]+"</p>")}</div></div>
 <div class="sum"><span>${_L[1435]}</span><b>${Math.round(tchance(p)*100)} %</b><span>${_L[1436]}</span><b class="${c>S.cash?'bad':''}">${eur(c)}</b></div>${own?`<p>${_L[1429]}${esc(tname(own))}${_L[1430]}</p>`:w?`<p>${_L[1431]} ${dur(w)}.</p>`:''}
 <div class="row sp"><button class="g" data-a="shut">${_L[1437]}</button><button class="b" data-a="tgo" ${!f||own||w||c>S.cash?'disabled':''}>${_L[1438]}</button></div>`,'trend')}
Object.assign(A,{trend:()=>{dTrend();return 1},tp:v=>{tsel={p:+v};dTrend();return 1},tf:v=>{const[k,n]=v.split(':');tsel={p:tsel.p,k,v:+n};dTrend();return 1},
 tgo:()=>{const p=ph(tsel.p),c=tprice();if(!p||!tsel.k||S.cash<c||twait())return 1;S.cash-=c;S.tw=now_()+8;if(Math.random()<tchance(p))madeTrend(p,{k:tsel.k,v:tsel.v});else{p.hype=Math.min(.6,p.hype+.08);news((_L[1439]+" ")+p.name+(" "+_L[1440]));open_(`<h2>${_L[1441]}</h2><p>${_L[1442]} ${esc(p.name)}${_L[1443]}</p><button class="b" data-a="shut">${_L[668]}</button>`,'tno')}head();return 1}});
/* Liste für die Marktseite */
function trendUI(){const A=act();return`<h2>${_L[1452]}</h2><div class="tr"><i style="background:${COL[S.trend.c][0]}"></i><p><b>${_L[1453]} ${2005+(S.w/48|0)}: ${COL[S.trend.c][1]}, ${pt(S.trend.p)}</b><br>${_L[1454]}</p></div>
 ${[...S.tr].sort((a,b)=>tpow(b)-tpow(a)).map(t=>{const n=A.filter(p=>tfit(p.d,t)).length,b=tpow(t);return`<div class="td ${t.own?'own':''}"><div class="row sp"><b>${t.k==='color'?`<i class="cd" style="background:${COL[t.v][0]}"></i>`:''}${esc(tname(t))}</b><span class="dim">${t.own?_L[1444]:t.by?(_L[1445]+" ")+esc(t.by):tphase(t)}</span></div>${t.n?`<small class="dim">${tlab(t)}${t.own?', '+tphase(t).toLowerCase():''}</small>`:''}<div class="bar"><i style="width:${Math.min(100,b/2*100)}%"></i></div><small class="dim">${n?`${n===1?_L[1446]:n+(" "+_L[1447])}: + ${Math.round(28*b)} ${_L[1448]}`:_L[1449]} ${_L[1450]} ${dur(t.len-(now_()-t.s))}</small></div>`}).join('')||("<p class=\"dim\">"+_L[1451]+"</p>")}
 <div><button class="b" data-a="trend">${_L[1426]}</button></div>`}
