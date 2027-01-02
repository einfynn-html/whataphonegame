/* Trends: kommen, erreichen ihren Höhepunkt und verschwinden. Mit Glück setzt der Spieler selbst einen. */
const AUTOM=[1,2,3,5,7,3,11],PNAME=PT.find(p=>p[0]==='back')[4].find(q=>q[0]==='pat')[3],matOf=d=>{const m=pv(d,'back.m',-1);return m<0?AUTOM[Math.min(6,d.material)]:m};
/* Art: Beschriftung, mögliche Werte zur aktuellen Zeit, Prüfung am Design */
const TK={color:[_L[217],v=>Cap(COL[v][1]),()=>COL.map((_,i)=>i),(d,v)=>allc(d).some(c=>fam(c)===v)],
 pat:[_L[222],v=>PNAME[v],()=>[1,2,3,4,5,6,7,8,9,10],(d,v)=>d.pat===v],
 mat:[_L[218],v=>FIN[v][0],()=>ME.map((e,i)=>[e,i]).filter(q=>q[0]<=Y()+1&&(q[1]<M0||q[0]>Y()-8)).map(q=>q[1]),(d,v)=>matOf(d)===v],
 form:[_L[57],v=>P.form.i[v][0],()=>P.form.i.slice(0,7).map((q,i)=>[q[1],i]).filter(q=>q[0]<=Y()+1&&(q[0]>Y()-12||q[1]>2&&Y()>2024)).map(q=>q[1]),(d,v)=>d.form===v],
 ex:[_L[1715],v=>X[v][1],()=>X.map((q,i)=>[q[2],i]).filter(q=>q[0]<=Y()+1&&q[0]>Y()-14).map(q=>q[1]),(d,v)=>d.ex.includes(X[v][0])],
 size:[_L[290],v=>SIZ[v]+_L[1716],()=>[0,2],(d,v)=>d.size===v]};
const tlab=t=>TK[t.k][0]+': '+TK[t.k][1](t.v),tname=t=>t.n||tlab(t),tfit=(d,t,p)=>TK[t.k][3](d,t.v,p),sysT=t=>t.k[1]==='_';
const tage=t=>clamp((now_()-t.s)/t.len,0,1),tpow=t=>{const a=tage(t);return t.p*(a<.25?.25+a*3:a>.65?Math.max(0,(1-a)/.35):1)},tphase=t=>tage(t)<.25?_L[1717]:tage(t)>.65?_L[1718]:_L[1719];
/* Mehr Nachfrage für passende Handys. System-Trends wirken auf alle Handys auf einmal, darum etwas schwächer */
const tadd=t=>(sysT(t)?.2:.28)*tpow(t),tpc=t=>Math.round(tadd(t)*100),tboost=(d,p)=>Math.min(2.2,1+S.tr.reduce((a,t)=>a+(tfit(d,t,p)?tadd(t):0),0));
const addTrend=t=>{S.tr.push({i:Math.random().toString(36).slice(2,8),s:now_(),...t});return S.tr.at(-1)};
function tweek(){S.tr=S.tr.filter(t=>{if(tage(t)<1)return true;news((_L[1720]+" ")+tname(t)+(" "+_L[1721]));return false});sysTrend();const n=S.tr.filter(t=>!t.own&&!sysT(t)).length;
 if(n<3&&Math.random()<(n?.07:.4)){const k=pick(Object.keys(TK).filter(k=>k[1]!=='_')),v=pick(TK[k][2]());if(!S.tr.some(t=>t.k===k&&t.v===v)){const t=addTrend({k,v,len:26+Math.random()*36|0,p:.7+Math.random()*.6});news((_L[1722]+" ")+tlab(t)+'.');toast((_L[1722]+" ")+tlab(t))}}
 /* Glückstreffer: ein beliebtes Handy wird von selbst zum Vorbild */
 if(!S.tr.some(t=>t.own&&!sysT(t)))for(const p of act()){if(p.rate<7||now_()-p.w<4)continue;const f=tfeat(p.d);if(f.length&&Math.random()<.0009*(p.rate-6)*(1+S.brand/60)*(p.stock?1:.3))return madeTrend(p,pick(f))}}
/* Womit ein Handy einen Trend setzen könnte */
const tfeat=d=>[...allc(d).map(fam).filter((v,i,a)=>a.indexOf(v)===i).map(v=>['color',v]),d.pat>0&&d.pat<11&&['pat',d.pat],['mat',matOf(d)],['form',d.form],...d.ex.map(e=>['ex',X.findIndex(x=>x[0]===e)]),d.size!==1&&['size',d.size]].filter(Boolean).map(([k,v])=>({k,v})).filter(f=>!S.tr.some(t=>t.k===f.k&&t.v===f.v));
let tnew=null,tsel={};
function madeTrend(p,f){tnew=addTrend({...f,own:1,n:p.name+'-Look',len:44+Math.random()*26|0,p:1.5+Math.random()*.5});S.ntr=(S.ntr||0)+1;S.brand=clamp(S.brand+7,1,100);p.hype=Math.min(.7,p.hype+.2);news(S.name+(" "+_L[1723]+" ")+tlab(tnew)+'.');W3?.snap(p);MP?.push(1);
 if($('dlg').open&&dk!=='trend')return toast(_L[1724]);open_(`${pic(p)}<h2>${_L[1725]}</h2><p>${_L[1726]} <b>${tlab(tnew)}</b>${_L[1727]} ${esc(p.name)}${_L[1728]}</p><div class="opt"><h3><label for="trn">${_L[1729]}</label></h3><input type="text" id="trn" data-i="trn" value="${esc(tnew.n)}" autocomplete="off"></div><button class="b" data-a="shut">${_L[1048]}</button>`,'tmade')}
/* Trend selbst anschieben: kostet Geld und braucht Glück */
const tchance=p=>clamp(.05+S.brand/380+(p.rate-5)*.035+S.ms*.35+UP.mkt.v[S.up.mkt]*.5,.03,.65),tprice=()=>Math.round(adc(4)*1.2/500)*500,twait=()=>Math.max(0,(S.tw||0)-now_());
function dTrend(){const A=act();if(!A.length)return open_(`<h2>${_L[1730]}</h2><p>${_L[1731]}</p><button class="b" data-a="shut">${_L[762]}</button>`,'trend');const p=A.find(q=>q.id===tsel.p)||A[0],F=tfeat(p.d),f=F.find(q=>q.k===tsel.k&&q.v===tsel.v)||F[0],c=tprice(),w=twait(),own=S.tr.find(t=>t.own&&!sysT(t));tsel={p:p.id,...f};
 open_(`<h2>${_L[1730]}</h2><p>${_L[1736]}</p>
 <div class="opt"><h3>${_L[1737]}</h3><div class="chips">${A.map(q=>`<button data-a="tp" data-v="${q.id}" aria-pressed="${q===p}">${esc(q.name)}<small>${_L[718]} ${nf(q.rate,1)}</small></button>`).join('')}</div></div>
 <div class="opt"><h3>${_L[1738]}</h3><div class="chips">${F.map(q=>`<button data-a="tf" data-v="${q.k}:${q.v}" aria-pressed="${q===f}">${tlab(q)}</button>`).join('')||("<p>"+_L[1732]+"</p>")}</div></div>
 <div class="sum"><span>${_L[1739]}</span><b>${Math.round(tchance(p)*100)} %</b><span>${_L[1542]}</span><b class="${c>S.cash?'bad':''}">${eur(c)}</b></div>${own?`<p>${_L[1733]}${esc(tname(own))}${_L[1734]}</p>`:w?`<p>${_L[1735]} ${dur(w)}.</p>`:''}
 <div class="row sp"><button class="g" data-a="shut">${_L[1740]}</button><button class="b" data-a="tgo" ${!f||own||w||c>S.cash?'disabled':''}>${_L[1741]}</button></div>`,'trend')}
Object.assign(A,{trend:()=>{dTrend();return 1},tp:v=>{tsel={p:+v};dTrend();return 1},tf:v=>{const[k,n]=v.split(':');tsel={p:tsel.p,k,v:+n};dTrend();return 1},
 tgo:()=>{const p=ph(tsel.p),c=tprice();if(!p||!tsel.k||S.cash<c||twait())return 1;S.cash-=c;S.tw=now_()+8;if(Math.random()<tchance(p))madeTrend(p,{k:tsel.k,v:tsel.v});else{p.hype=Math.min(.6,p.hype+.08);news((_L[1742]+" ")+p.name+(" "+_L[1743]));open_(`<h2>${_L[1744]}</h2><p>${_L[1745]} ${esc(p.name)}${_L[1746]}</p><button class="b" data-a="shut">${_L[703]}</button>`,'tno')}head();return 1}});
/* Liste für die Marktseite */
function trendUI(){const A=act();return`<h2>${_L[1755]}</h2><div class="tr"><i style="background:${COL[S.trend.c][0]}"></i><p><b>${_L[1756]} ${2005+(S.w/48|0)}: ${COL[S.trend.c][1]}, ${pt(S.trend.p)}</b><br>${_L[1757]}</p></div>
 ${S.tr.filter(t=>!sysT(t)).sort((a,b)=>tpow(b)-tpow(a)).map(t=>{const n=A.filter(p=>tfit(p.d,t,p)).length,b=tpow(t);return`<div class="td ${t.own?'own':''}"><div class="row sp"><b>${t.k==='color'?`<i class="cd" style="background:${COL[t.v][0]}"></i>`:''}${esc(tname(t))}</b><span class="dim">${t.own?_L[1747]:t.by?(_L[1748]+" ")+esc(t.by):tphase(t)}</span></div>${t.n?`<small class="dim">${tlab(t)}${t.own?', '+tphase(t).toLowerCase():''}</small>`:''}<div class="bar"><i style="width:${Math.min(100,b/2*100)}%"></i></div><small class="dim">${n?`${n===1?_L[1749]:n+(" "+_L[1750])}: + ${tpc(t)} ${_L[1751]}`:_L[1752]} ${_L[1753]} ${dur(t.len-(now_()-t.s))}</small></div>`}).join('')||("<p class=\"dim\">"+_L[1754]+"</p>")}
 <div><button class="b" data-a="trend">${_L[1730]}</button></div>${sysTUI()}`}

/* ---------- System-Trends ab 2009 ---------- */
/* Es zählt das Design der Version, die auf den Handys läuft. Änderungen gelten also erst mit dem nächsten Update. */
const STW=192,STC=(k,i=0)=>OCT[i][2].find(q=>q[0]==='~'+k),hell_=c=>{const n=parseInt(c.slice(1,7),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
/* Merkmale eines Systems. dk: 1 dunkel, 0 hell, 2 richtet sich nach dem Hintergrund vom Handy */
const ssig=()=>{const o=osE(S.os),b=o.bgm;return{shp:o.shp,sty:o.sty,ac:fam(o.ac),lay:o.lay,dck:o.dck,fnt:o.fnt,bgm:b,nav:o.nav,lck:o.lck,fx:o.fx||0,w:(o.w||[]).length,dk:b===0?2:b===3?3:b===5?(era_(osg()).dk?1:0):(b===2?hell_(o.b1):(hell_(o.b1)+hell_(o.b2||o.b1))/2)<.5?1:0,f:OF.filter(f=>osHas(f[0])).map(f=>f[0])}};
/* Hält fest, womit die aktuelle Version herauskam. Solange sie auf keinem Handy läuft, zählt der Entwurf */
const sfix=()=>{const x=S.os.vs?.find(q=>q.v===S.os.v);if(x&&(!x.t||!S.phones.some(p=>p.d.os&&osOf(p.d)===S.os&&p.ov===S.os.v)))x.t=ssig();return x?.t};
const srel=p=>p?inOS(p.d,()=>p.ov!==undefined&&p.ov!==S.os.v?S.os.vs?.find(q=>q.v===p.ov)?.t:sfix()):sfix(),sfit=(t,g,d=S.d)=>!!g&&STK[t.k][4](g,t.v,d);
const STK={};{const upTo=n=>Array.from({length:n},(_,i)=>i),opt=(k,i,name,vals,sec)=>STK['s_'+k]=[name||STC(k,i)[1],v=>STC(k,i)[3][v],vals,,(g,v)=>g[k]===v,sec??i];
 STK.s_dk=[_L[585],v=>v?_L[207]:_L[206],()=>[0,1],,(g,v,d)=>(g.dk===2?d.wall===9&&!pv(d,'display.wp',0)?-1:wltd(d)?0:1:g.dk)===v,1];
 opt('shp',0,'',()=>upTo(5));opt('sty',0,'',()=>upTo(5));opt('lay',0,'',()=>upTo(osgM()<3?2:4));opt('dck',0,'',()=>osgM()<2?[]:upTo(4));
 STK.s_ac=[_L[1758],v=>Cap(COL[v][1]),()=>upTo(10),,(g,v)=>g.ac===v,1];
 opt('bgm',1,'',()=>osgM()<2?[1,2]:[1,2,4]);opt('fnt',1,'',()=>upTo(5));opt('fx',1,'',()=>upTo(Math.min(8,osgM()-2)).slice(1));opt('nav',2,'',()=>upTo(4));opt('lck',3,_L[1759],()=>upTo(4));
 STK.s_w=[_L[1281],()=>_L[1760],()=>osgM()<2?[]:[1],,g=>g.w>1&&g.f.includes('widget'),7];
 STK.s_of=[_L[1761],v=>OF[v]?.[1]||'',()=>OF.map((f,i)=>[f[2],i]).filter(q=>q[0]<=Y()&&q[0]>Y()-9).map(q=>q[1]),,(g,v)=>g.f.includes(OF[v]?.[0]),8];
 /* Ein Handy passt, wenn es dein System benutzt und seine Version das Merkmal hat */
 for(const k in STK){STK[k][3]=(d,v,p)=>!!d.os&&osUse(d)&&d.display>0&&sfit({k,v},srel(p),d);TK[k]=STK[k]}}
function sysTrend(){if(S.w<STW||!osOn())return;sfix();const l=S.tr.filter(sysT),n=l.filter(t=>!t.own).length,first=!S.stf;
 if(first||n<2&&Math.random()<(n?.04:.22)){S.stf=1;const k=pick(Object.keys(STK).filter(k=>!l.some(t=>t.k===k)&&STK[k][2]().length)),v=pick(STK[k][2]()),t=addTrend({k,v,len:44+Math.random()*40|0,p:.8+Math.random()*.6});news((_L[1762]+" ")+tlab(t)+'.');toast(first?_L[1763]:(_L[1762]+" ")+tlab(t))}
 if(usum()>1000&&Math.random()<.0012*Math.max(0,osScore()-55)/10*(1+S.brand/60))sysOwn()}
/* Glückstreffer: Alle wollen ein System wie deins */
function sysOwn(){if(S.w<STW||S.tr.some(t=>t.own&&sysT(t)))return;const p=act().filter(p=>osUse(p.d)&&osOf(p.d)===S.os&&p.d.display>0&&p.ov===S.os.v).at(-1);if(!p)return;const g=srel(p),F=Object.keys(STK).filter(k=>k!=='s_w'&&!S.tr.some(t=>t.k===k)).flatMap(k=>{const v=STK[k][2]().filter(v=>sfit({k,v},g,p.d));return v.length?[{k,v:pick(v)}]:[]});if(!F.length)return;
 tnew=addTrend({...pick(F),own:1,n:S.os.n+'-Look',len:50+Math.random()*30|0,p:1.5+Math.random()*.5});S.ntr=(S.ntr||0)+1;S.brand=clamp(S.brand+6,1,100);news(S.os.n+(" "+_L[1764]+" ")+tlab(tnew)+'.');MP?.push(1);if($('dlg').open)return toast(_L[1765]);
 open_(`${pic(p)}<h2>${_L[1766]}</h2><p>${_L[1726]} <b>${esc(tlab(tnew))}</b>${_L[1767]} ${esc(S.os.n)}${_L[1768]}</p><div class="opt"><h3><label for="trn">${_L[1729]}</label></h3><input type="text" id="trn" data-i="trn" value="${esc(tnew.n)}" autocomplete="off"></div><button class="b" data-a="shut">${_L[1048]}</button>`,'tmade')}
/* Karten für die Marktseite und für die Systemseite */
function sysTUI(own){const l=S.tr.filter(sysT).sort((a,b)=>tpow(b)-tpow(a)),on=osOn(),A=act(),g=on&&ssig();
 return`<h2>${_L[1777]}</h2>${trBtn()}${S.w<STW?("<p class=\"dim\">"+_L[1769]+"</p>"):!on?("<p class=\"dim\">"+_L[1770]+"</p>"):!l.length?("<p class=\"dim\">"+_L[1771]+"</p>"):l.map(t=>{const n=A.filter(p=>tfit(p.d,t,p)).length,dr=sfit(t,g),rl=sfit(t,sfix());
 return`<div class="td ${t.own?'own':''}"><div class="row sp"><b>${t.k==='s_ac'?`<i class="cd" style="background:${COL[t.v][0]}"></i>`:''}${esc(tname(t))}</b><span class="dim">${t.own?_L[1747]:t.by?(_L[1748]+" ")+esc(t.by):tphase(t)}</span></div>${t.n?`<small class="dim">${esc(tlab(t))}</small>`:''}<div class="bar"><i style="width:${Math.min(100,tpow(t)/2*100)}%"></i></div><small class="${n?'good':'dim'}">${n?`${n===1?_L[1749]:n+(" "+_L[1750])}: + ${tpc(t)} ${_L[1751]}`:_L[1752]} ${_L[1753]} ${dur(t.len-(now_()-t.s))}</small>
 ${rl?n<A.filter(p=>osUse(p.d)&&p.d.display>0).length&&A.some(p=>osUse(p.d)&&osOf(p.d)===S.os&&p.ov<S.os.v)?("<small>"+_L[1772]+"</small><div><button class=\"g\" data-a=\"tover\">"+_L[696]+"</button></div>"):'':dr?`<small><b>${_L[1773]}</b> ${_L[1774]}</small><div><button class="b" data-a="oup" ${S.cash<oupc()?'disabled':''}>${_L[1583]} ${S.os.v+1}${_L[1584]}${eur(oupc())})</button></div>`:`<div><button class="g" data-a="stgo" data-v="${t.k}">${_L[1775]}</button></div>`}</div>`}).join('')}${on&&l.length&&!own?("<p class=\"dim\">"+_L[1776]+"</p>"):''}`}
/* ---------- Trend-Knopf: passt das System auf einmal an alle laufenden System-Trends an ---------- */
const TBK=['shp','sty','lay','dck','fnt','fx','nav','lck','ac','bgm','b1','b2','b3','w','off','bgd','bgh','bgp'],otrd=()=>S.tr.filter(sysT),omis=()=>{const g=ssig();return otrd().filter(t=>!sfit(t,g))};
function trendFit(){const o=S.os,bak=Object.fromEntries(TBK.map(k=>[k,o[k]===undefined?null:JSON.parse(JSON.stringify(o[k]))])),L=omis().sort((a,b)=>(a.k==='s_dk')-(b.k==='s_dk')),did=[],not=[];if(!L.length)return{did,not};
 for(const t of L){const k=t.k.slice(2),v=t.v;if(k==='ac')o.ac=COL[v][0];else if(k==='w')o.w=[...new Set([...(o.w||[]),0,1])];else if(k==='of')o.off=(o.off||[]).filter(f=>f!==OF[v]?.[0]);
  else if(k==='dk'){/* Hintergrund behält seine Art, wird aber dunkel oder hell */if(![1,2,4].includes(o.bgm)){o.bgm=1;o.b1=mix(o.ac,'#808080',.35);o.b2=mix(o.ac,'#808080',.1)}const z=v?'#05070d':'#ffffff';for(const q of['b1','b2','b3'])if(o[q])for(let i=0;i<9&&(v?hell_(o[q])>.3:hell_(o[q])<.72);i++)o[q]=mix(o[q],z,.3);o.bgp=0;if(v)o.bgh=0;else o.bgd=0}
  else o[k]=v;const g=ssig();if(sfit(t,g))did.push(t);else not.push([t,k==='of'||k==='w'&&!S.of.includes('widget')?'f':olag()?'u':'x'])}
 o.tb=bak;return{did,not}}
let tfr=null;function dTrd(){const{did,not}=tfr,c=oupc(),w=Math.max(0,(S.os.lu??-99)+12-S.w),all=otrd().every(t=>sfit(t,sfix()));
 open_(`<h2>${did.length?esc(S.os.n)+(" "+_L[1778]):_L[1779]}</h2>${did.map(t=>`<div class="td"><b class="good">✓ ${esc(tlab(t))}</b></div>`).join('')}${not.map(([t,y])=>`<div class="td"><b>${esc(tlab(t))}</b><small>${y==='f'?_L[1780]:y==='u'?_L[1781]:_L[1782]}</small></div>`).join('')}
 ${all?'':`<p>${w?(_L[1783]+" ")+dur(w)+'.':_L[1784]}</p>`}<div class="row sp">${did.length?("<button class=\"g\" data-a=\"trbk\">"+_L[570]+"</button>"):''}<button class="g" data-a="shut">${all||w?_L[1785]:_L[1786]}</button>${all||w?not.some(q=>q[1]==='f')?("<button class=\"b\" data-a=\"trlab\">"+_L[553]+"</button>"):'':`<button class="b" data-a="trup" ${S.cash<c?'disabled':''}>${_L[1583]} ${S.os.v+1}${_L[1584]}${eur(c)})</button>`}</div>`,'trd')}
/* Der Knopf selbst, für die Systemseite und den Markt */
const trBtn=()=>{const n=omis().length,l=otrd().length;return S.w<STW||!osOn()||!l?'':`<div class="trb"><button class="b" data-a="strd" ${n?'':'disabled'}>${n?_L[1787]:_L[1788]}</button><small class="dim">${n?(S.osx.length?'<b>'+esc(S.os.n)+':</b> ':'')+_L[1789]:_L[1790]}</small></div>`};
Object.assign(A,{strd:()=>{tfr=trendFit();if(!tfr.did.length&&!tfr.not.length)return;W3?.view('f');draw();dTrd();return 1},trbk:()=>{const b=S.os.tb;if(b){for(const k of TBK)b[k]===null?delete S.os[k]:S.os[k]=b[k];delete S.os.tb;toast(_L[1516])}shut();draw();return 1},trup:()=>{shut();A.oup();draw();return 1},trlab:()=>{shut();tab='lab_';pop=true;top_();draw();return 1}});
Object.assign(A,{stgo:k=>{if($('dlg').open)shut();pop=true;A.tosys();osec=STK[k][5];osv=OCT[osec]?OCT[osec][1]:'home';W3?.view('f');draw();setTimeout(()=>$('panel').querySelector('#sysb')?.scrollIntoView({block:'start',behavior:'smooth'}),60);return 1}});
