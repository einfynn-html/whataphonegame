/* Trends: kommen, erreichen ihren Höhepunkt und verschwinden. Mit Glück setzt der Spieler selbst einen. */
const AUTOM=[1,2,3,5,7,3,11],PNAME=PT.find(p=>p[0]==='back')[4].find(q=>q[0]==='pat')[3],matOf=d=>{const m=pv(d,'back.m',-1);return m<0?AUTOM[Math.min(6,d.material)]:m};
/* Art: Beschriftung, mögliche Werte zur aktuellen Zeit, Prüfung am Design */
const TK={color:['Farbe',v=>Cap(COL[v][1]),()=>COL.map((_,i)=>i),(d,v)=>allc(d).some(c=>fam(c)===v)],
 pat:['Muster',v=>PNAME[v],()=>[1,2,3,4,5,6,7,8,9,10],(d,v)=>d.pat===v],
 mat:['Material',v=>FIN[v][0],()=>ME.map((e,i)=>[e,i]).filter(q=>q[0]<=Y()+1).map(q=>q[1]),(d,v)=>matOf(d)===v],
 form:['Bauform',v=>P.form.i[v][0],()=>P.form.i.slice(0,7).map((q,i)=>[q[1],i]).filter(q=>q[0]<=Y()+1&&(q[0]>Y()-12||q[1]>2&&Y()>2024)).map(q=>q[1]),(d,v)=>d.form===v],
 ex:['Extra',v=>X[v][1],()=>X.map((q,i)=>[q[2],i]).filter(q=>q[0]<=Y()+1).map(q=>q[1]),(d,v)=>d.ex.includes(X[v][0])],
 size:['Größe',v=>SIZ[v]+'e Handys',()=>[0,2],(d,v)=>d.size===v]};
const tlab=t=>TK[t.k][0]+': '+TK[t.k][1](t.v),tname=t=>t.n||tlab(t),tfit=(d,t)=>TK[t.k][3](d,t.v);
const tage=t=>clamp((now_()-t.s)/t.len,0,1),tpow=t=>{const a=tage(t);return t.p*(a<.25?.25+a*3:a>.65?Math.max(0,(1-a)/.35):1)},tphase=t=>tage(t)<.25?'Steigt gerade':tage(t)>.65?'Lässt nach':'Auf dem Höhepunkt';
/* Mehr Nachfrage für passende Handys */
const tboost=d=>Math.min(2.2,1+S.tr.reduce((a,t)=>a+(tfit(d,t)?.28*tpow(t):0),0));
const addTrend=t=>{S.tr.push({i:Math.random().toString(36).slice(2,8),s:now_(),...t});return S.tr.at(-1)};
function tweek(){S.tr=S.tr.filter(t=>{if(tage(t)<1)return true;news('Der Trend '+tname(t)+' ist vorbei.');return false});const n=S.tr.filter(t=>!t.own).length;
 if(n<3&&Math.random()<(n?.07:.4)){const k=pick(Object.keys(TK)),v=pick(TK[k][2]());if(!S.tr.some(t=>t.k===k&&t.v===v)){const t=addTrend({k,v,len:26+Math.random()*36|0,p:.7+Math.random()*.6});news('Neuer Trend: '+tlab(t)+'.');toast('Neuer Trend: '+tlab(t))}}
 /* Glückstreffer: ein beliebtes Handy wird von selbst zum Vorbild */
 if(!S.tr.some(t=>t.own))for(const p of act()){if(p.rate<7||now_()-p.w<4)continue;const f=tfeat(p.d);if(f.length&&Math.random()<.0009*(p.rate-6)*(1+S.brand/60)*(p.stock?1:.3))return madeTrend(p,pick(f))}}
/* Womit ein Handy einen Trend setzen könnte */
const tfeat=d=>[...allc(d).map(fam).filter((v,i,a)=>a.indexOf(v)===i).map(v=>['color',v]),d.pat>0&&d.pat<11&&['pat',d.pat],['mat',matOf(d)],['form',d.form],...d.ex.map(e=>['ex',X.findIndex(x=>x[0]===e)]),d.size!==1&&['size',d.size]].filter(Boolean).map(([k,v])=>({k,v})).filter(f=>!S.tr.some(t=>t.k===f.k&&t.v===f.v));
let tnew=null,tsel={};
function madeTrend(p,f){tnew=addTrend({...f,own:1,n:(p.name+'-Look').slice(0,22),len:44+Math.random()*26|0,p:1.5+Math.random()*.5});S.ntr=(S.ntr||0)+1;S.brand=clamp(S.brand+7,1,100);p.hype=Math.min(.7,p.hype+.2);news(S.name+' setzt einen eigenen Trend: '+tlab(tnew)+'.');W3?.snap(p);MP?.push(1);
 if($('dlg').open&&dk!=='trend')return toast('Du hast einen eigenen Trend gesetzt!');open_(`${pic(p)}<h2>Du hast einen Trend gesetzt!</h2><p>Alle wollen jetzt <b>${tlab(tnew)}</b>, so wie beim ${esc(p.name)}. Dein Ruf steigt und passende Handys verkaufen sich viel besser.</p><div class="opt"><h3><label for="trn">Wie soll der Trend heißen?</label></h3><input type="text" id="trn" data-i="trn" maxlength="22" value="${esc(tnew.n)}" autocomplete="off"></div><button class="b" data-a="shut">Super!</button>`,'tmade')}
/* Trend selbst anschieben: kostet Geld und braucht Glück */
const tchance=p=>clamp(.05+S.brand/380+(p.rate-5)*.035+S.ms*.35+UP.mkt.v[S.up.mkt]*.5,.03,.65),tprice=()=>Math.round(adc(4)*1.2/500)*500,twait=()=>Math.max(0,(S.tw||0)-now_());
function dTrend(){const A=act();if(!A.length)return open_(`<h2>Eigenen Trend starten</h2><p>Dafür musst du zuerst ein Handy verkaufen.</p><button class="b" data-a="shut">Schließen</button>`,'trend');const p=A.find(q=>q.id===tsel.p)||A[0],F=tfeat(p.d),f=F.find(q=>q.k===tsel.k&&q.v===tsel.v)||F[0],c=tprice(),w=twait(),own=S.tr.find(t=>t.own);tsel={p:p.id,...f};
 open_(`<h2>Eigenen Trend starten</h2><p>Influencer und Werbung sollen dein Handy zum Vorbild machen. Ob es klappt, ist Glückssache. Ruf, Testnote und Marktanteil helfen.</p>
 <div class="opt"><h3>Welches Handy?</h3><div class="chips">${A.map(q=>`<button data-a="tp" data-v="${q.id}" aria-pressed="${q===p}">${esc(q.name)}<small>Testnote ${nf(q.rate,1)}</small></button>`).join('')}</div></div>
 <div class="opt"><h3>Was soll Trend werden?</h3><div class="chips">${F.map(q=>`<button data-a="tf" data-v="${q.k}:${q.v}" aria-pressed="${q===f}">${tlab(q)}</button>`).join('')||'<p>Alles an diesem Handy ist schon im Trend.</p>'}</div></div>
 <div class="sum"><span>Chance</span><b>${Math.round(tchance(p)*100)} %</b><span>Kosten</span><b class="${c>S.cash?'bad':''}">${eur(c)}</b></div>${own?`<p>Dein Trend „${esc(tname(own))}“ läuft noch. Warte, bis er vorbei ist.</p>`:w?`<p>Die Influencer brauchen eine Pause. Nächster Versuch in ${dur(w)}.</p>`:''}
 <div class="row sp"><button class="g" data-a="shut">Zurück</button><button class="b" data-a="tgo" ${!f||own||w||c>S.cash?'disabled':''}>Versuchen</button></div>`,'trend')}
Object.assign(A,{trend:()=>{dTrend();return 1},tp:v=>{tsel={p:+v};dTrend();return 1},tf:v=>{const[k,n]=v.split(':');tsel={p:tsel.p,k,v:+n};dTrend();return 1},
 tgo:()=>{const p=ph(tsel.p),c=tprice();if(!p||!tsel.k||S.cash<c||twait())return 1;S.cash-=c;S.tw=now_()+8;if(Math.random()<tchance(p))madeTrend(p,{k:tsel.k,v:tsel.v});else{p.hype=Math.min(.6,p.hype+.08);news('Der Trendversuch mit dem '+p.name+' ist verpufft.');open_(`<h2>Diesmal hat es nicht geklappt</h2><p>Die Leute haben kurz hingeschaut, aber ein Trend wurde nicht daraus. Immerhin kennen jetzt ein paar mehr dein ${esc(p.name)}. In 8 Wochen kannst du es wieder versuchen.</p><button class="b" data-a="shut">Weiter</button>`,'tno')}head();return 1}});
/* Liste für die Marktseite */
function trendUI(){const A=act();return`<h2>Trends</h2><div class="tr"><i style="background:${COL[S.trend.c][0]}"></i><p><b>Jahrestrend ${2005+(S.w/48|0)}: ${COL[S.trend.c][1]}, ${pt(S.trend.p)}</b><br>Passt dein Handy dazu, steigt sein Stil.</p></div>
 ${[...S.tr].sort((a,b)=>tpow(b)-tpow(a)).map(t=>{const n=A.filter(p=>tfit(p.d,t)).length,b=tpow(t);return`<div class="td ${t.own?'own':''}"><div class="row sp"><b>${t.k==='color'?`<i class="cd" style="background:${COL[t.v][0]}"></i>`:''}${esc(tname(t))}</b><span class="dim">${t.own?'Dein Trend':t.by?'Von '+esc(t.by):tphase(t)}</span></div>${t.n?`<small class="dim">${tlab(t)}${t.own?', '+tphase(t).toLowerCase():''}</small>`:''}<div class="bar"><i style="width:${Math.min(100,b/2*100)}%"></i></div><small class="dim">${n?`${n===1?'Eins deiner Handys passt':n+' deiner Handys passen'}: + ${Math.round(28*b)} % Verkauf`:'Keins deiner Handys passt dazu'} · noch ${dur(t.len-(now_()-t.s))}</small></div>`}).join('')||'<p class="dim">Gerade gibt es keinen besonderen Trend.</p>'}
 <div><button class="b" data-a="trend">Eigenen Trend starten</button></div>`}
