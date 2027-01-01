/* Dein Firmenhandy: bestellen, E-Mails lesen und beantworten. Dazu das Tutorial. */

/* ---------- Firmenhandy ---------- */
let ms_='home',mid=0,mst='',mld=0;
/* Technik-Alter eines Handys: Chip zählt am meisten. Danach richten sich Ladezeit und Lieferzeit. */
const mera=d=>d?era(d,'chip')*.6+era(d,'soft')*.4:2004,mlat=(d=S.mine?.d)=>Math.round(clamp(1900-(mera(d)-2003)*105,0,1900)),mdays=(d=S.mine?.d)=>clamp(Math.round(7-(mera(d)-2004)*.25),2,7);
/* Generation der Oberfläche: 0 Text, 1 Pixel, 2 glänzend, 3 flach, 4 Zukunft */
const mgen=d=>!d?(Y()<2008?1:3):d.form>5||d.display>6?4:d.form>3||d.display>3?3:d.form===3?2:d.display>0?1:0;
const wgen=()=>Math.min(Y()<2008?0:Y()<2012?1:Y()<2019?2:Y()<2030?3:4,[0,1,3,3,4][mgen(S.mine?.d)]);
const mspd=d=>`<small>${mlat(d)?(_L[1638]+" ")+nf(mlat(d)/1000,1)+' s':_L[1639]} ${_L[1640]} ${mdays(d)} ${_L[1641]}</small>`;
const AIC={mail:[_L[1642],'#2f6bff','M3 5h18v14H3zM3 6l9 7 9-7'],order:[_L[1643],'#1fa35c','M3 4h3l3 11h10l2-8H7M9 20h1M17 20h1'],web:[_L[1072],'#ff8a1f','M12 3a9 9 0 1 0 .01 0zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'],shop:[_L[1644],'#7a3fd0','M7 2h10v20H7zM11 18h2']};
const mxp=m=>m.re===undefined&&m.o.length>0&&m.x<S.w,unread=()=>S.mails.filter(m=>!m.rd&&!mxp(m)).length,mcost=p=>p.me?0:p.price;
/* Kandidaten: eigene Modelle umsonst, alles andere kostet den Ladenpreis */
const mlist=()=>[...S.phones.slice(-6).reverse().map(p=>({...p,co:S.name,me:1})),...friends().flatMap(f=>f.l),...[0,1,2,3].flatMap(i=>rivPhones(i))].filter(p=>p.id!==S.mine?.id);
const mineNeed=()=>("<p><b class=\"bad\">"+_L[1645]+"</b> "+_L[1646]+"</p><div><button class=\"b\" data-a=\"mob\" data-v=\"shop\">"+_L[603]+"</button></div>");
const mback=`<button class="mbk" data-a="mgo" data-v="home" aria-label="${_L[1647]}"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3"/></svg></button>`;
function mbody(){if(ms_==='shop'||!S.mine){const l=mlist();return`<div class="mh">${S.mine?mback:''}<b>${S.mine?_L[1648]:_L[1649]}</b></div><div class="ml">${l.map(p=>`<div class="mp">${mini(p)}<span><b>${esc(p.name)}</b><small>${esc(p.co)}</small>${mspd(p.d)}</span><button class="b" data-a="mbuy" data-v="${esc(p.id)}" ${S.cash<mcost(p)?'disabled':''}>${p.me?_L[1650]:nf(p.price)+' €'}</button></div>`).join('')}</div>`}
 if(ms_==='mail')return`<div class="mh">${mback}<b>${_L[1642]}</b></div><div class="ml">${unread()?("<button class=\"g mrb\" data-a=\"mrall\">"+_L[1651]+"</button>"):''}${S.mails.map(m=>`<div class="mw ${mxp(m)?'xp':m.rd?'':'nw'}"><button class="mm" data-a="mopn" data-v="${m.id}"><b>${esc(m.f)}</b><span>${esc(m.s)}</span><small>${dat(m.w)}${mxp(m)?(" "+_L[1652]):m.re===undefined&&m.o.length?(" "+_L[1653]):''}</small></button>${m.rd||mxp(m)?'':`<button class="lk mrb" data-a="mrd" data-v="${m.id}">${_L[1654]}</button>`}</div>`).join('')||("<p>"+_L[1655]+"</p>")}</div>`;
 if(ms_==='read'){const m=S.mails.find(q=>q.id===mid);if(!m){ms_='mail';return mbody()}return`<div class="mh"><button class="mbk" data-a="mgo" data-v="mail" aria-label="${_L[1658]}"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3"/></svg></button><b>${esc(m.f)}</b></div><div class="ml mr"><h3>${esc(m.s)}</h3><small>${dat(m.w)}</small><p>${esc(m.t)}</p>${m.re!==undefined?`<div class="mq"><small>${_L[1656]}</small><b>${esc(m.re)}</b></div><p>${esc(m.ro)}</p>`:mxp(m)?("<p class=\"bad\">"+_L[1657]+"</p>"):m.o.map((o,i)=>`<button class="${i?'g':'b'}" data-a="mans" data-v="${i}">${esc(o)}</button>`).join('')}</div>`}
 if(ms_==='order'){const A=act();return`<div class="mh">${mback}<b>${_L[1643]}</b></div><div class="ml"><p class="mi2">${_L[1660]} ${mdays()} ${_L[1661]}</p>${A.map(p=>{const inc=p.inc.reduce((a,o)=>a+o.n,0),n=Math.min(UP.fab.v[S.up.fab],Math.max(500,Math.round(p.dem*10)));return`<div class="mo"><div class="row sp"><b>${esc(p.name)}</b><small>${_L[786]} ${big(p.stock)}${inc?' + '+big(inc):''}</small></div><div class="row">${[.25,1,2].map(k=>Math.max(50,Math.round(n*k/50)*50)).filter((v,i,a)=>v<=UP.fab.v[S.up.fab]&&a.indexOf(v)===i).map(v=>`<button class="g" data-a="mord" data-v="${p.id}:${v}" ${S.cash<v*unit(p.d)?'disabled':''}>${nf(v)}<small>${eur(v*unit(p.d))}</small></button>`).join('')}</div><label class="tog"><input type="checkbox" data-i="auto" data-v="${p.id}" ${p.auto?'checked':''}>${_L[650]}</label></div>`}).join('')||("<p>"+_L[1659]+"</p>")}</div>`}
 if(ms_==='web')return webP();
 const n=unread();return`<div class="mc"><b class="mck">${$('clock').textContent}</b><small>${dat(now_())}</small></div><div class="mi">${Object.entries(AIC).map(([k,a])=>`<button data-a="mgo" data-v="${k}"><i style="background:${a[1]}"><svg viewBox="0 0 24 24"><path d="${a[2]}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${k==='mail'&&n?`<u>${n}</u>`:''}</i>${a[0]}</button>`).join('')}</div><p class="mn">${esc(S.mine.name)}<br>${S.mine.me?_L[1662]:(_L[1266]+" ")+esc(S.mine.co)+_L[1663]}</p>`}
const MKEY=['1','2','3','4','5','6','7','8','9','*','0','#'];
let mhid=0;
const mdk=()=>innerWidth>=({s:1130,l:1290}[document.documentElement.dataset.size]||1190)&&innerHeight>=620,mvis=()=>mdk()?S.started&&!mhid:dk==='mob'&&$('dlg').open,mroot=()=>mdk()?$('mobd'):$('dlg');
/* Festes Handy neu zeichnen, wird bei jeder Änderung der Kopfzeile aufgerufen */
function mdock(){const on=mdk()&&S.started&&!mhid,e=$('mobd');document.documentElement.dataset.mob=on?1:0;e.hidden=!on;if(on){if(dk==='mob'&&$('dlg').open){dk=od='';$('dlg').close()}morph(e,mhtml())}$('mob').setAttribute('aria-expanded',mvis())}
function dMob(){if(mdk()){mhid=0;return mdock()}open_(mhtml()+`<button class="g" data-a="shut">${S.mine?_L[1664]:_L[670]}</button>`,'mob')}
/* Größe: ganzer Bildschirm muss zu sehen sein, lange Tastenhandys dürfen unten aus dem Bild ragen */
function mfit(f){const dock=mdk(),av=dock?innerHeight-(tab==='werk'?352:tab==='show'?250:190):innerHeight*.74,mw=dock?(f.scr[2]>.9&&f.W>2?300:262):Math.min(330,innerWidth-70),b=(f.scr[1]+f.scr[3])*f.H,h=Math.min(av,dock?620:700);let s=Math.min(mw/f.W,h/(b+.1*f.H));if(!dock)s=Math.min(s,Math.max(h/f.H,230/(f.scr[2]*f.W)));const H=f.H*s,cut=dock?Math.min(H,h):H;return{s,w:f.W*s,H,v:cut}}
function mhtml(){const d=S.mine?.d,g=mgen(d),key=d&&d.form<3,f=d&&W3?W3.face(d,S.mine.co):null,own=S.mine?.me&&osUse(d),inner=`<div class="mt"><span class="mck">${$('clock').textContent}</span><span>${esc(d?own?S.os.n:S.mine.co:_L[1665])}</span></div>${mbody()}${mld?`<div class="mld"><i></i><b>${mld===2?_L[1666]:_L[1667]}</b></div>`:''}`;
 const bg=d&&W3&&g&&ms_==='home'?`background:url(${W3.wallp(d,own)}) center/cover;`:'',os=own?`--ir:${['28%','50%','5%','50% 12% 50% 12%','30%',S.os.ir/2+'%'][S.os.shp]};--pri:${S.os.ac};`:'',cl=`g${g} ${d?'f'+d.form:''} ${own?'own s'+S.os.sty:''} ${bg?'wpc':''} ${bg&&[1,3,6].includes(d.wall)&&!(own&&S.os.bgm)?'lt':''}`;
 if(f){const q=mfit(f),p=(r,x='')=>`left:${(r[0]*100).toFixed(2)}%;top:${(r[1]*100).toFixed(2)}%;width:${(r[2]*100).toFixed(2)}%;height:${(r[3]*100).toFixed(2)}%;${x}`,rad=Math.max(2,(d.form>3?Math.max(3,pv(d,'display.r',-1)<0?d.r-6:pv(d,'display.r',0)):3)*f.k*q.s),hole=f.cam.filter(c=>c[1]>=f.scr[1]-.01&&c[2]<.6);if(mdk())document.documentElement.style.setProperty('--mw',Math.round(q.w+18)+'px');
  return`<div class="mobx" style="width:${q.w.toFixed(1)}px;height:${q.v.toFixed(1)}px"><div class="mob real ${cl}" style="--mr:${rad.toFixed(1)}px;${os}width:${q.w.toFixed(1)}px;height:${q.H.toFixed(1)}px;background-image:url(${f.u})"><div class="ms" style="${p(f.scr,bg)}">${inner}</div>${hole.map(c=>`<i class="mho" style="${p(c)}"></i>`).join('')}${f.keys&&d.form<2?`<div class="mk3" style="${p(f.keys)}">${MKEY.map(k=>`<button data-a="mkey" data-v="${k}" aria-label="${_L[1668]} ${k}"></button>`).join('')}</div>`:''}${f.home?`<button class="mho2" data-a="mkey" data-v="0" aria-label="${_L[1258]}" style="${p(f.home)}"></button>`:''}</div></div>`}
 if(mdk())document.documentElement.style.setProperty('--mw','262px');return`<div class="mob ${cl}" style="--mc:${d?d.col:'#2b2d33'};--mr:${d?clamp(d.r,10,40):24}px;${os}"><div class="ms" style="${bg}">${inner}</div>${key?`<div class="mk2">${MKEY.map(k=>`<button data-a="mkey" data-v="${k}" aria-label="${_L[1668]} ${k}">${k}</button>`).join('')}</div>`:''}</div>`}
/* Alte Handys brauchen länger, bis etwas passiert */
function mwait(f,k=1){const t=mlat()*k*(tutOn()?.35:1);if(mld)return 1;if(t<60){f();return 1}mld=k>1.2?2:1;dMob();setTimeout(()=>{mld=0;if(mvis())f();else if(k>1.2)f(1)},t);return 1}
Object.assign(A,{mob:v=>{if(mdk()&&!v&&!mhid&&!tutOn()){mhid=1;mdock();return 1}ms_=v||'home';mld=0;dMob();return 1},mgo:v=>mwait(()=>{ms_=v;mst='';dMob();$('dlg').scrollTop=0}),mst:v=>mwait(()=>{mst=v;dMob();const e=mroot().querySelector('.ml');if(e)e.scrollTop=0},1.1),
 /* Zifferntasten: Nummer wählt den Eintrag, 0 geht zurück, * und # blättern */
 mkey:v=>{const s=mroot().querySelector('.ms'),l=s.querySelector('.ml');if(mld)return 1;if(v==='*'||v==='#'){l?.scrollBy({top:v==='#'?90:-90,behavior:'smooth'});return 1}if(v==='0'){s.querySelector('.mbk')?.click();return 1}const b=[...(l||s).querySelectorAll('button')].filter(e=>!e.disabled&&!e.classList.contains('mbk')&&!e.classList.contains('mrb'))[v-1];b?.click();return 1},
 mbuy:v=>{const p=mlist().find(q=>String(q.id)===v);if(!p||S.cash<mcost(p))return 1;const first=!S.mine;S.cash-=mcost(p);S.mine={id:p.id,name:p.name,co:p.co,me:p.me?1:0,d:JSON.parse(JSON.stringify(p.d))};toast(p.name+(" "+_L[1669]));mld=0;if(first)mwelc();ms_='home';head();dMob();save();return 1},
 mrd:v=>{const q=S.mails.find(q=>q.id===+v);if(q)q.rd=1;head();dMob();save();return 1},mrall:()=>{S.mails.forEach(q=>q.rd=1);head();dMob();save();return 1},
 mopn:v=>mwait(()=>{mid=+v;const m=S.mails.find(q=>q.id===mid);if(m)m.rd=1;ms_='read';head();dMob()},.8),
 mans:v=>{const m=S.mails.find(q=>q.id===mid);if(!m||m.re!==undefined||m.x<S.w)return 1;const o=m.e<0?MW[2+ +v]:EV[m.e](m.k)[2+ +v];if(!o)return 1;m.re=m.o[v];m.ro=o[1]();news(m.ro);head();dMob();save();return 1},
 mord:v=>mwait(q=>{const[i,n]=v.split(':').map(Number),p=ph(i),k=p?order(p,n):0;S.ord=(S.ord||0)+(k?1:0);toast(k?nf(k)+(" "+_L[1670]+" ")+mdays()+(" "+_L[1641]):_L[968]);head();if(!q)dMob();save()},1.6),
 more:()=>{ms_='order';dMob();return 1}});

/* ---------- Internet: 2005 nur Text, später bunt, dann modern ---------- */
const SITES=[['test',_L[1671],_L[1672]],['news',_L[1673],_L[1674]],['forum',_L[1675],_L[1676]]];
const fname_=k=>NAMES[(S.w*7+k*13)%NAMES.length];
function posts(){const o=[],b=[...act()].sort((p,q)=>q.rate-p.rate)[0],w=S.w/4|0;
 for(const t of S.tr.slice(0,2))o.push((_L[1677]+" ")+tlab(t)+_L[1678]);
 const sg=SEG[w%5],at=AT.find(a=>a[0]===Object.keys(sg.w).sort((x,y)=>sg.w[y]-sg.w[x])[0]);o.push(sg.n+(_L[1679]+" ")+at[1]+'.');
 if(b){const a=attrs(b.d),l=[...AT].sort((x,y)=>a[x[0]]-a[y[0]]);o.push((_L[1680]+" ")+b.name+(_L[1681]+" ")+l.at(-1)[1]+(_L[1682]+" ")+l[0][1]+'.')}
 const i=w%4,n=rivPhones(i,Math.floor(Y())+1)[0];o.push((_L[1683]+" ")+n.name+(" "+_L[564]+" ")+RIV[i].n+(" "+_L[1684]+" ")+P.chip.i[n.d.chip][0]+(" "+_L[439]+" ")+P.camera.i[n.d.camera][0]+'.');
 o.push(Y()<2008?_L[1685]:Y()<2012?_L[1686]:Y()<2030?_L[1687]:_L[1688]);return o}
function webP(){const g=wgen(),s=SITES.find(q=>q[0]===mst),y=Math.floor(Y()),im=p=>g?mini(p):'',back=s?("<button class=\"mbk\" data-a=\"mst\" data-v=\"\" aria-label=\""+_L[1689]+"\"><svg viewBox=\"0 0 24 24\"><path d=\"M15 4l-8 8 8 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/></svg></button>"):mback;let h='';
 if(!s)h=`<h3>${g<2?_L[1690]:_L[1691]}</h3>${SITES.map(q=>`<button class="wl" data-a="mst" data-v="${q[0]}"><b>${q[1]}</b><span>${q[2]}</span></button>`).join('')}`;
 if(mst==='test'){const l=[...act().map(p=>({...p,co:S.name,me:1})),...friends().flatMap(f=>f.l),...[0,1,2,3].flatMap(i=>rivPhones(i))].map(p=>[p,p.rate??rateOf(p.d)]).sort((a,b)=>b[1]-a[1]).slice(0,10);h=`<h3>${_L[1693]} ${y}</h3>${l.map(([p,n],i)=>`<button class="wl wp ${p.me?'me':''}" data-a="see" data-v="${esc(p.id)}">${im(p)}<b>${i+1}. ${esc(p.name)}</b><span>${esc(p.co)} ${_L[1692]} ${nf(n,1)} · ${nf(p.price)} €</span></button>`).join('')}`}
 if(mst==='news'){const q=[{n:S.name,v:S.ms},...RIV.map((r,i)=>({n:r.n,v:S.rs[i]}))].sort((a,b)=>b.v-a.v);h=`<h3>${_L[1694]}</h3><div class="wt">${q.map((r,i)=>`<span>${i+1}. ${esc(r.n)}</span><b>${pct(r.v)}</b>`).join('')}</div><h3>${_L[711]}</h3>${S.news.slice(0,8).map(n=>`<div class="wn"><small>${dat(n.w)}</small>${esc(n.t)}</div>`).join('')||("<p>"+_L[700]+"</p>")}`}
 if(mst==='forum')h=`<h3>${_L[1695]}</h3>${posts().map((t,i)=>`<div class="wn"><small>${fname_(i)}</small>${esc(t)}</div>`).join('')}`;
 return`<div class="mh">${back}<b>${s?s[1]:_L[1072]}</b></div><div class="ml wb w${g}">${h}${g===1?`<p class="wc">${_L[1696]} ${String(4512+S.w*37).padStart(7,'0')}</p>`:''}</div>`}

/* ---------- E-Mails ---------- */
const MW=[_L[1697],_L[1698],[_L[1699],()=>{S.cash+=2000;return _L[1700]}],[_L[1701],()=>{S.cash+=2000;S.brand=clamp(S.brand+1,1,100);return _L[1702]}]];
const addMail=(f,s,t,o,e,k,wk=10)=>{S.mails.unshift({id:S.mid=(S.mid||0)+1,f,s,t,o,e,k,w:now_(),x:S.w+wk});S.mails.length=Math.min(S.mails.length,30);head()};
function mwelc(){addMail(_L[1703],MW[0],MW[1],[MW[2][0],MW[3][0]],-1,0,9999)}
/* Absender zu den Ereignissen in EV, gleiche Reihenfolge */
const EF=[_L[1704],_L[1705],_L[1706],_L[1707],_L[1708],_L[1709],_L[1710]];
const top1=()=>[...act()].sort((a,b)=>b.last-a.last)[0];
const EX=[[_L[1711],()=>{const p=top1(),n=Math.round(Math.max(40,p.dem*1.5)/10)*10,pr=Math.round(p.price*.88);return[(_L[1712]+" ")+nf(n)+' × '+p.name,(_L[1713]+" ")+nf(n)+(" "+_L[1714]+" ")+nf(pr)+(" "+_L[1715]),[_L[1716],()=>{const q=top1();if(!q)return _L[1717];const k=Math.min(q.stock,n);q.stock-=k;q.sold+=k;S.units+=k;q.rev+=k*pr;q.mx[2][0]+=k;S.cash+=k*pr;S.rev+=k*pr;return k?nf(k)+(" "+_L[1718]+" ")+eur(k*pr)+(" "+_L[433]):_L[1719]}],[_L[888],()=>_L[1720]]]},()=>act().length>0],
 [_L[1721],()=>[_L[1722],_L[1723],[_L[1724],()=>{S.brand=clamp(S.brand+2,1,100);return _L[1725]}],[_L[1726],()=>{const g=Math.random()<.5;S.brand=clamp(S.brand+(g?5:-3),1,100);return g?_L[1727]:_L[1728]}]],()=>1],
 [_L[1729],()=>{const p=top1();return[(_L[1730]+" ")+p.name+(" "+_L[1731]),_L[1732],[_L[1733],()=>{S.cash-=p.price;S.brand=clamp(S.brand+2,1,100);return _L[1734]}],[_L[1735],()=>{S.brand=clamp(S.brand+(Math.random()<.6?1:-1),1,100);return _L[1736]}]]},()=>act().length>0],
 [_L[1737],()=>[_L[1738],_L[1739],[_L[477],()=>_L[1740]],[_L[1741],()=>{const k=Math.min(Math.max(0,S.cash)*.02,5e5);S.cash-=k;return (_L[1742]+" ")+eur(k)+(" "+_L[1743])}]],()=>1],
 [_L[1744],()=>{const n=Math.floor(S.rp*.3),g=Math.round(n*ppay()*1.6);return[_L[1745],(_L[914]+" ")+nf(n)+(" "+_L[1746]+" ")+eur(g)+_L[1747],[_L[940],()=>{const k=Math.min(n,S.rp);S.rp-=k;S.cash+=g*(n?k/n:0);return _L[1748]}],[_L[1749],()=>_L[1750]]]},()=>S.rp>20],
 [_L[1751],()=>{const r=Math.random()*3|0,n=pick(NAMES);return[n+(" "+_L[1752]),(_L[1753]+" ")+[_L[357],_L[359],_L[361]][r]+(" "+_L[1754]),[_L[1755],()=>{S.cand.unshift({id:++S.pid,n,r,k:5});return n+(" "+_L[1756])}],[_L[1757],()=>n+(" "+_L[1758])]]},()=>1],
 [()=>RIV[S.w%4].n,()=>{const i=S.w%4,r=rivPhones(i)[0];return[_L[1759],(_L[1760]+" ")+r.name+(" "+_L[1761]),[_L[1762],()=>{act().forEach(p=>p.hype=Math.min(.7,p.hype+.06));return _L[1763]}],[_L[1764],()=>{S.brand=clamp(S.brand+1,1,100);return _L[1765]}]]},()=>S.ms>.01]];
/* Werte einer Mail liegen in k, damit Antworten auch nach dem Laden stimmen */
const EVN=EV.length;EX.forEach(x=>EV.push(k=>{const m=k&&k.sd!==undefined?k.sd:0;return evSeed(m,x[1])}));
function evSeed(sd,f){const o=Math.random;let z=sd||1;Math.random=()=>(z=z*16807%2147483647)/2147483647;let r;try{r=f()}finally{Math.random=o}return r}
function mailEv(){let i,n=0;do i=Math.random()*EV.length|0;while(n++<60&&(i===5&&!S.res.length||i<EVN&&!act().length||i>=EVN&&!EX[i-EVN][2]()||i===S.lastev));S.lastev=i;const k=i<EVN?scale():{sd:1+Math.random()*2e9|0},e=EV[i](k),f=i<EVN?EF[i]:EX[i-EVN][0];
 addMail(typeof f==='function'?f():f,e[0],e[1],e.slice(2).map(o=>o[0]),i,k);toast((_L[1766]+" ")+e[0])}
function event(){S.ev=5+Math.random()*8|0;if(!S.mine)return;mailEv()}
/* Ein eigenes Modell in der Tasche ist Werbung */
function mobWeek(){if(S.mine?.me&&S.brand<60)S.brand=clamp(S.brand+.12,1,100);if(S.mine&&pst(S.mine.d)>1&&!S.mine.om){S.mine.om=1;toast((_L[1767]+" ")+S.mine.name+(" "+_L[1622]))}}

/* ---------- Tutorial ---------- */
/* Jeder Schritt: Titel, Text, Ziel auf dem Bildschirm, fertig wenn. Nur das Ziel lässt sich antippen. */
const Q1=q=>{const e=typeof q==='string'?document.querySelector(q):q;return e&&e.getClientRects().length?e:null},inD=q=>$('dlg').open?Q1('#dlg '+q):null,inM=q=>mvis()?Q1((mdk()?'#mobd ':'#dlg ')+q):null;
const goTab=t=>Q1(`#tabs [data-v=${t}]`),at=t=>tab===t&&pop;
let tsn='';
const TUT=[
 {t:_L[1768],x:()=>_L[1769],b:_L[1770]},
 {t:_L[1771],x:()=>_L[1772],s:()=>Q1('#labels [data-l=team]')||goTab('team'),d:()=>at('team')},
 {t:_L[580],x:()=>(_L[1773]+" ")+Math.min(3,seats())+(" "+_L[1774]),s:()=>at('team')?Q1('#teamc .plan'):goTab('team'),d:()=>seats()>=3,p:()=>{tools.team='desk';sel=''}},
 {t:_L[594],x:()=>{const r=[1,0,2].find(r=>!S.team.some(p=>p.r===r));return[_L[1775],_L[1776],_L[1777]][r]||''},s:()=>{if(!at('team'))return goTab('team');const r=[1,0,2].find(r=>!S.team.some(p=>p.r===r)),c=S.cand.find(p=>p.r===r);return c&&Q1(`#teamc [data-a=hire][data-v="${c.id}"]`)},d:()=>[0,1,2].every(r=>S.team.some(p=>p.r===r)),p:()=>{for(const r of[0,1,2])if(!S.team.some(p=>p.r===r)&&!S.cand.some(p=>p.r===r))S.cand.push({id:++S.pid,n:pick(NAMES),r,k:2})}},
 {t:_L[1778],x:()=>_L[1779],s:()=>inM('.ml')||(mvis()?null:Q1('#mob')),d:()=>!!S.mine},
 {t:_L[1780],x:()=>ms_==='read'&&mvis()?_L[1781]:_L[1782],s:()=>!mvis()?Q1('#mob'):ms_==='read'?inM('.ml'):ms_==='mail'?inM('.mm'):ms_==='home'?inM('[data-v=mail]'):inM('.mbk'),d:()=>S.mails.every(m=>m.e!==-1||m.re!==undefined)},
 {t:_L[922],x:()=>mdk()?_L[1783]:_L[1784],get b(){return mdk()?_L[624]:''},s:()=>inD('[data-a=shut]'),d:()=>!mdk()&&!$('dlg').open},
 {t:_L[1785],x:()=>_L[1786],s:()=>goTab('werk'),d:()=>at('werk')},
 {t:_L[1787],x:()=>_L[1788],s:()=>at('werk')?Q1('#panel .pbox'):goTab('werk'),d:()=>tsn&&JSON.stringify(S.d)!==tsn,p:()=>{part='teile';ptc='back';tsn=JSON.stringify(S.d);draw();W3?.view('b')}},
 {t:_L[51],x:()=>hasTone('ring',S.d.ring)?_L[1789]:part==='tone'?_L[1790]:_L[1791],s:()=>!at('werk')?goTab('werk'):part!=='tone'?Q1('#panel [data-a=part_][data-v=tone]'):[...document.querySelectorAll('#panel .opt')][hasTone('ring',S.d.ring)?1:0],d:()=>hasTone('ring',S.d.ring)&&hasTone('noti',S.d.noti)},
 {t:_L[532],x:()=>dk==='dev'&&$('dlg').open?_L[1792]:_L[1793],s:()=>$('dlg').open?inD('#dc'):at('werk')?Q1('#go .b'):goTab('werk'),d:()=>!!S.proj||S.phones.length>0,f:1},
 {t:_L[772],x:()=>!at('laden')?_L[1794]:!stn('kasse')?tools.laden!=='kasse'?_L[1795]:_L[1796]:tools.laden!=='regal'?_L[1797]:_L[1798],s:()=>{if(!at('laden'))return goTab('laden');const k=stn('kasse')?'regal':'kasse';return tools.laden!==k?Q1(`#ladenc [data-a=tool][data-v=${k}]`):Q1('#ladenc .plan')},d:()=>stn('kasse')>0&&slots().length>0},
 {t:_L[1799],x:()=>at('lab_')?_L[1800]:_L[1801],s:()=>at('lab_')?Q1([...document.querySelectorAll('#labc .nd.next .b:not([disabled])')][0]):goTab('lab_'),d:()=>S.res.length>0||S.nres>0},
 {t:_L[1802],x:()=>{const j=S.proj;return j&&j.left>0?(_L[1803]+" ")+Math.round((1-j.left/j.all)*100)+(" "+_L[1804]):_L[1805]},s:()=>Q1('#speed'),d:()=>!S.proj||S.proj.left<=0,run:1,p:()=>{if(tab!=='firma'){tab='firma';pop=false}S.speed=3;draw()}},
 {t:_L[1806],x:()=>$('dlg').open?_L[1807]:_L[1808],s:()=>$('dlg').open?inD('#dc'):at('markt')?Q1('#markt_ [data-a=launch]'):goTab('markt'),d:()=>S.phones.length>0,f:1},
 {t:_L[1809],x:()=>_L[1810],s:()=>inD('#dc'),d:()=>!$('dlg').open},
 {t:_L[1811],x:()=>_L[1812],p:()=>{ms_='home';if(mdk())dMob()},s:()=>!mvis()?Q1('#mob'):ms_==='order'?inM('.ml'):ms_==='home'?inM('[data-v=order]'):inM('.mbk'),d:()=>mvis()&&ms_==='order'&&!mld},
 {t:_L[1813],x:()=>_L[1814],b:_L[1815],e:()=>{S.cash+=10000;S.speed=1;shut()}}];
const tutOn=()=>S.started&&S.tut>=0&&S.tut<TUT.length&&!S.mp;
/* Zeit steht im Tutorial, außer wenn das Team entwickelt */
const tutStop=()=>tutOn()&&!TUT[S.tut].run;
let tst=-1,tgt=null,tkey='';
setInterval(()=>{const t=$('clock').textContent;document.querySelectorAll('.mck').forEach(e=>{if(e.textContent!==t)e.textContent=t})},250);
addEventListener('resize',()=>{if(S.started)mdock()});
function tutTick(){const T_=$('tut');if(!tutOn()){if(!T_.hidden){$('dlg').style.paddingTop='';T_.hidden=true;document.body.append(T_)}tst=-1;tgt=null;return}
 let n=0;while(n++<30&&TUT[S.tut]&&TUT[S.tut].d?.()&&tst===S.tut){S.tut++;tst=-1;$('dlg').style.paddingTop='';save();if(!tutOn())return tutTick();const q=TUT[S.tut];if(q.p){q.p();tst=S.tut}else tst=S.tut}
 const q=TUT[S.tut];if(tst!==S.tut){tst=S.tut;q.p?.()}
 const host=$('dlg').open?$('dlg'):document.body;if(T_.parentNode!==host)host.append(T_);T_.hidden=false;tgt=q.s?.()||null;
 const h=`<div id="tb"><small>${_L[1816]} ${S.tut+1} ${_L[564]} ${TUT.length}</small><b>${q.t}</b><p>${q.x()}</p>${q.b?`<button class="b" id="tnext">${q.b}</button>`:''}</div>`;if(h!==tkey||!$('tb')){tkey=h;$('tw').innerHTML=loc(h);tgt?.scrollIntoView?.({block:'nearest'})}
 const H=$('th'),B=$('tb'),W=innerWidth,V=innerHeight;if(tgt&&!q.b){let r=tgt.getBoundingClientRect();const pb=tgt.closest('#pbody,#dlg');let t=r.top,b=r.bottom;if(pb){const c=pb.getBoundingClientRect();if(b<c.top+20||t>c.bottom-20){tgt.scrollIntoView({block:'center'});r=tgt.getBoundingClientRect();t=r.top;b=r.bottom}t=Math.max(t,c.top);b=Math.min(b,c.bottom)}
  H.style.cssText=`left:${r.left-5}px;top:${t-5}px;width:${r.width+10}px;height:${Math.max(0,b-t)+10}px`;const bw=B.offsetWidth,bh=B.offsetHeight;let x=clamp(r.left+r.width/2-bw/2,8,W-bw-8),y=V-b>bh+24?b+16:t>bh+24?t-bh-16:0;if(!y){/* kein Platz darüber oder darunter */if(r.left>bw+24){y=clamp(t+20,8,V-bh-8);x=r.left-bw-16}else if(W-r.right>bw+24){y=clamp(t+20,8,V-bh-8);x=r.right+16}else y=8}const D=$('dlg'),full=D.open&&(y===8||y===V-bh-8)&&r.left<=bw+24;if(D.open){const pt=full?bh+16+'px':'';if(D.style.paddingTop!==pt)D.style.paddingTop=pt;if(full){y=D.getBoundingClientRect().top+8;x=(W-bw)/2}}B.style.cssText=`left:${x}px;top:${y}px`}
 else{H.style.cssText=`left:${W/2}px;top:${V/2}px;width:0;height:0`;B.style.cssText=`left:${(W-B.offsetWidth)/2}px;top:${(V-B.offsetHeight)/2}px`}}
const tutOk=e=>{const n=e.target;if(!(n instanceof Element))return false;if(n.closest('#tut'))return true;const q=TUT[S.tut];if(!tgt||q.b)return false;return tgt===n||tgt.contains(n)};
for(const ev of['click','dblclick'])document.addEventListener(ev,e=>{if(!tutOn())return;if(e.target.closest?.('#tnext')){e.stopPropagation();const q=TUT[S.tut];q.e?.();S.tut++;save();tutTick();draw();return}if(!tutOk(e)){e.stopPropagation();e.preventDefault();const b=$('tb');b?.classList.remove('sk2');void b?.offsetWidth;b?.classList.add('sk2')}else setTimeout(tutTick,30)},true);
document.addEventListener('keydown',e=>{if(!tutOn())return;if(e.key==='Escape'||e.code==='Space'&&e.target===document.body){e.preventDefault();e.stopPropagation()}},true);
$('dlg').addEventListener('cancel',e=>{if(tutOn())e.preventDefault()},true);
setInterval(tutTick,140);
