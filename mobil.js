/* Dein Firmenhandy: bestellen, E-Mails lesen und beantworten. Dazu das Tutorial. */

/* ---------- Firmenhandy ---------- */
let ms_='home',mid=0,mst='',mld=0;
/* Technik-Alter eines Handys: Chip zählt am meisten. Danach richten sich Ladezeit und Lieferzeit. */
const mera=d=>d?era(d,'chip')*.6+era(d,'soft')*.4:2004,mlat=(d=S.mine?.d)=>Math.round(clamp(1900-(mera(d)-2003)*105,0,1900)),mdays=(d=S.mine?.d)=>clamp(Math.round(7-(mera(d)-2004)*.25),2,7);
/* Generation der Oberfläche: 0 Text, 1 Pixel, 2 glänzend, 3 flach, 4 Zukunft */
const mgen=d=>!d?(Y()<2008?1:3):d.form>5||d.display>6?4:d.form>3||d.display>3?3:d.form===3?2:d.display>0?1:0;
const wgen=()=>Math.min(Y()<2008?0:Y()<2012?1:Y()<2019?2:Y()<2030?3:4,[0,1,3,3,4][mgen(S.mine?.d)]);
const mspd=d=>`<small>${mlat(d)?(_L[1839]+" ")+nf(mlat(d)/1000,1)+' s':_L[1840]} ${_L[1841]} ${mdays(d)} ${_L[1842]}</small>`;
const AIC={mail:[_L[1843],'#2f6bff','M3 5h18v14H3zM3 6l9 7 9-7'],order:[_L[1844],'#1fa35c','M3 4h3l3 11h10l2-8H7M9 20h1M17 20h1'],web:[_L[1117],'#ff8a1f','M12 3a9 9 0 1 0 .01 0zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'],shop:[_L[1845],'#7a3fd0','M4 8h16l-1 13H5zM8 8a4 4 0 0 1 8 0'],own:[_L[1846],'#d6336c','M8 2h9v16H8zM5 6v16h9'],set:[_L[1847],'#5c6470','M12 9a3 3 0 1 0 .01 0zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2']};
const mxp=m=>m.re===undefined&&m.o.length>0&&m.x<S.w,unread=()=>S.mails.filter(m=>!m.rd&&!mxp(m)).length,mcost=p=>mf('pay')?Math.max(1,Math.round(p.price*.95)):p.price,mhas=id=>S.own.some(p=>String(p.id)===String(id));
/* Akku: jede Seite kostet Strom, bessere Akkus halten länger. Liegt ein Handy weg, lädt es viel schneller. */
const mbat=p=>Math.round(p?.bt??100),muse=d=>Math.max(1.5,5.5-Math.max(0,era(d,'battery')-2004)*.2);
function mdrain(k=1){const p=S.mine;if(!p||tutOn())return;p.bt=Math.max(0,(p.bt??100)-muse(p.d)*k*mload());if(p.bt<=0){p.off=1;toast((_L[1848]+" ")+p.name+(" "+_L[1849]))}}
function mday(){for(const p of S.own){p.bt=Math.min(100,(p.bt??100)+(p===S.mine?4:25));if(p.off&&p.bt>=20)p.off=0}}
/* Das benutzte Handy ist immer eins aus der Sammlung */
function mfix(){S.own=Array.isArray(S.own)?S.own:[];if(S.mine){const i=S.own.findIndex(p=>String(p.id)===String(S.mine.id));if(i<0)S.own.push(S.mine);else S.mine=S.own[i]}}
const msell=p=>Math.round((p.pr||0)*.4*ofac(p.d)),mnew=()=>{const p=act().at(-1);return p&&!mhas(p.id)?p:null};
/* Im Shop: eigene Modelle, die gerade im Laden sind, und alle Handys der anderen */
const mlist=()=>[...act().reverse().map(p=>({...p,co:S.name,me:1})),...friends().flatMap(f=>f.l),...[0,1,2,3].flatMap(i=>rivPhones(i))].filter(p=>!mhas(p.id));
const mineNeed=()=>("<p><b class=\"bad\">"+_L[1850]+"</b> "+_L[1851]+"</p><div><button class=\"b\" data-a=\"mob\" data-v=\"shop\">"+_L[634]+"</button></div>");
const mback=`<button class="mbk" data-a="mgo" data-v="home" aria-label="${_L[1852]}"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3"/></svg></button>`;
const mbody_=k=>{const q=ms_;ms_=k;const s=S.set,o=S.mine.off;S.set={...s,fl:0,wl:1};S.mine.off=0;try{return mbody()}finally{ms_=q;S.set=s;S.mine.off=o}};
function mbody(){if(S.mine?.off&&ms_!=='own')return`<div class="moff"><svg viewBox="0 0 24 24"><path d="M2 8h17v9H2zM21 11v3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 10h2v5H4z" fill="#ff4d5e"/></svg><b>${_L[1853]}</b><p>${_L[1854]} ${mbat(S.mine)} %</p><button class="b" data-a="mown">${_L[1855]}</button></div>`;
 {const q=ms_==='own'?null:apPage();if(q!==null)return q}
 if(ms_==='own'&&S.mine)return`<div class="mh">${S.mine.off?'':mback}<b>${_L[1846]}</b></div><div class="ml">${S.own.map(p=>{const on=p===S.mine;return`<div class="mp ${on?'on':''}">${mini(p)}<span><b>${esc(p.name)}</b><small>${esc(p.co)} ${_L[1858]} ${mbat(p)} %</small>${mspd(p.d)}${olb(p.d)}</span><div class="mpb">${on?("<small class=\"good\">"+_L[1856]+"</small>"):`<button class="b" data-a="mtake" data-v="${esc(p.id)}" ${p.off?'disabled':''}>${p.off?_L[1853]:_L[1857]}</button><button class="lk mrb" data-a="msell" data-v="${esc(p.id)}">${_L[578]}${nf(msell(p))} €)</button>`}</div></div>`}).join('')}<p class="mi2">${_L[1859]}</p></div>`;
 if(ms_==='shop'||!S.mine){const l=mlist();return`<div class="mh">${S.mine?mback:''}<b>${_L[1861]}</b></div><div class="ml">${l.map(p=>`<div class="mp">${mini(p)}<span><b>${esc(p.name)}</b><small>${esc(p.co)}</small>${mspd(p.d)}</span><button class="b" data-a="mbuy" data-v="${esc(p.id)}" ${S.cash<mcost(p)||p.me&&p.stock<1?'disabled':''}>${p.me&&p.stock<1?_L[1860]:nf(mcost(p))+' €'}</button></div>`).join('')}</div>`}
 if(ms_==='mail')return`<div class="mh">${mback}<b>${_L[1843]}</b></div><div class="ml">${unread()?("<button class=\"g mrb\" data-a=\"mrall\">"+_L[1862]+"</button>"):''}${S.mails.map(m=>`<div class="mw ${mxp(m)?'xp':m.rd?'':'nw'}"><button class="mm" data-a="mopn" data-v="${m.id}"><b>${esc(m.f)}</b><span>${esc(m.s)}</span><small>${dat(m.w)}${mxp(m)?(" "+_L[1863]):m.re===undefined&&m.o.length?(" "+_L[1864]):''}</small></button>${m.rd||mxp(m)?'':`<button class="lk mrb" data-a="mrd" data-v="${m.id}">${_L[1865]}</button>`}</div>`).join('')||("<p>"+_L[1866]+"</p>")}</div>`;
 if(ms_==='read'){const m=S.mails.find(q=>q.id===mid);if(!m){ms_='mail';return mbody()}return`<div class="mh"><button class="mbk" data-a="mgo" data-v="mail" aria-label="${_L[1871]}"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3"/></svg></button><b>${esc(m.f)}</b></div><div class="ml mr"><h3>${esc(m.s)}</h3><small>${dat(m.w)}</small><p>${esc(m.t)}</p>${mf('secure')&&m.e===EVN+3?("<p class=\"bad\"><b>"+_L[1867]+"</b></p>"):''}${mf('ai')&&m.re===undefined&&!mxp(m)&&m.o.length>1?`<div class="mq"><small>${_L[1868]}</small><b>${esc(m.o[m.e===EVN+3?0:m.e===5||m.e>=0&&S.cash<5e4&&/€/.test(m.o[0])?1:0])}</b></div>`:''}${m.re!==undefined?`<div class="mq"><small>${_L[1869]}</small><b>${esc(m.re)}</b></div><p>${esc(m.ro)}</p>`:mxp(m)?("<p class=\"bad\">"+_L[1870]+"</p>"):m.o.map((o,i)=>`<button class="${i?'g':'b'}" data-a="mans" data-v="${i}">${esc(o)}</button>`).join('')}</div>`}
 if(ms_==='order'){const A=act();return`<div class="mh">${mback}<b>${_L[1844]}</b></div><div class="ml"><p class="mi2">${_L[1873]} ${mdays()} ${_L[1874]}</p>${A.map(p=>{const inc=p.inc.reduce((a,o)=>a+o.n,0),n=Math.min(UP.fab.v[S.up.fab],Math.max(500,Math.round(p.dem*10)));return`<div class="mo"><div class="row sp"><b>${esc(p.name)}</b><small>${_L[827]} ${big(p.stock)}${inc?' + '+big(inc):''}</small></div><div class="row">${[.25,1,2].map(k=>Math.max(50,Math.round(n*k/50)*50)).filter((v,i,a)=>v<=UP.fab.v[S.up.fab]&&a.indexOf(v)===i).map(v=>`<button class="g" data-a="mord" data-v="${p.id}:${v}" ${S.cash<v*unit(p.d)?'disabled':''}>${nf(v)}<small>${eur(v*unit(p.d))}</small></button>`).join('')}</div><label class="tog"><input type="checkbox" data-i="auto" data-v="${p.id}" ${p.auto?'checked':''}>${_L[691]}</label></div>`}).join('')||("<p>"+_L[1872]+"</p>")}</div>`}
 if(ms_==='web')return webP();
 const n=unread();return`<div class="mc"><b class="mck">${$('clock').textContent}</b><small>${dat(now_())}</small></div><div class="mi">${Object.entries(AIC).map(([k,a])=>`<button data-a="mgo" data-v="${k}"><i style="background:${a[1]}"><svg viewBox="0 0 24 24"><path d="${a[2]}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${k==='mail'&&n?`<u>${n}</u>`:k==='shop'&&mnew()?'<u>1</u>':''}</i>${a[0]}</button>`).join('')}</div><p class="mn">${esc(S.mine.name)}<br>${S.mine.me?_L[1875]:(_L[1441]+" ")+esc(S.mine.co)+_L[1876]}</p>`}
const MKEY=['1','2','3','4','5','6','7','8','9','*','0','#'];
let mhid=0;
const mdk=()=>innerWidth>=({s:1130,l:1290}[document.documentElement.dataset.size]||1190)&&innerHeight>=620,mvis=()=>mdk()?S.started&&!mhid:dk==='mob'&&$('dlg').open,mroot=()=>mdk()?$('mobd'):$('dlg');
/* Festes Handy neu zeichnen, wird bei jeder Änderung der Kopfzeile aufgerufen */
function mdock(){const on=mdk()&&S.started&&!mhid,e=$('mobd');document.documentElement.dataset.mob=on?1:0;e.hidden=!on;if(on){if(dk==='mob'&&$('dlg').open){dk=od='';$('dlg').close()}morph(e,mhtml())}$('mob').setAttribute('aria-expanded',mvis())}
function dMob(){if(mdk()){mhid=0;return mdock()}open_(mhtml()+`<button class="g" data-a="shut">${S.mine?_L[1877]:_L[711]}</button>`,'mob')}
/* Größe: das ganze Handy muss zu sehen sein. Ist der Bildschirm dann klein, wird der Inhalt mit verkleinert. */
function mfit(f){const dock=mdk(),av=dock?innerHeight-($('rival').hidden?0:$('rival').offsetHeight*(+getComputedStyle(document.documentElement).getPropertyValue('--z')||1)+6)-92:innerHeight-128,mw=dock?(f.W>2?360:300):innerWidth-52,s=Math.min(mw/f.W,Math.max(260,av)/f.H),sw=f.scr[2]*f.W*s,sh=f.scr[3]*f.H*s,z=clamp(Math.min(sw/190,sh/190),.55,1);return{s,w:f.W*s,H:f.H*s,v:f.H*s,z,sw,sh}}
/* Auf dem eigenen System liegen die Anpassungen des Nutzers über dem, was in der Werkstatt festgelegt ist */
const withUser=f=>{if(S.mine.d.fo){vnew_=0;return asOS(S.mine.d,f,S.cus)}const o=S.os,m=S.mine;if(m.ov===undefined)vfix();/* Ein altes Handy behält seine alte Version */vnew_=o.v;S.os={...o,...S.cus,v:m.ov??o.v,g:Math.min(osg(),m.ov<o.v?vgen(m.ov):99)};try{return f()}finally{S.os=o}},mhtml=()=>mow()?withUser(mhtml_):mhtml_();
function mhtml_(){const d=S.mine?.d,g=mow()?Math.min(4,osg()):mgen(d),key=d&&d.form<3,f=d&&W3?W3.face(d,S.mine.co):null,own=mow(),ak0=own&&!S.mine.off?akey():'',ak=ak0&&adStop(ak0)?(ade=ak0,ms_='des',ak0):ak0,lk=ak?adLook(ak):null,inner=`<button class="mt ${own?'c'+S.os.bar:''}" data-a="mnot" aria-label="${_L[1881]}" aria-expanded="${!!mnt}">${own&&!S.mine.off?osBar():`<span class="mck">${$('clock').textContent}</span><span>${esc(d?own?S.os.n:S.mine.co:_L[1878])}</span>${d?`<span class="mbt ${mbat(S.mine)<20?'lo':''}">${S.mine?.off?'':`${st_('fl')?mi_('M3 12l18-8-7 17-3-7z'):''}${!st_('snd')||st_('dnd')?mi_('M6 17V11a6 6 0 0 1 12 0v6M4 17h16M4 3l16 18'):''}`}${mbat(S.mine)} %</span>`:''}`}</button>${ak?adWrap(mbody(),ak):mbody()}${own&&!S.mine.off?osNav():''}${mboot&&own?osBoot():''}${mnt&&S.mine&&!S.mine.off?shade():''}${d&&st_('li')&&!S.mine.off?'<i class="mlt"></i>':''}<i class="mdim"></i>${mld?`<div class="mld"><i></i><b>${mld===2?_L[1879]:_L[1880]}</b></div>`:''}`;
 const bg=S.mine?.off&&ms_!=='own'?'background:#050507;color:#fff;':d&&W3&&(own||g&&ms_==='home')?`background:url(${W3.wallp(d,own)}) center/cover;`:'',os=own?osVars():'',vs=d?`--br:${dim_()};--tz:${TZV[st_('tz')]};`:'',cl=`g${g} ${d&&st_('dk')&&g?'dkm':''} ${S.mine?.off&&ms_!=='own'?'moffd':''} ${d?'f'+d.form:''} ${own?'own s'+S.os.sty:''} ${bg&&!S.mine.off?'wpc':''} ${bg&&!S.mine.off&&[1,3,6].includes(d.wall)&&!(own&&S.os.bgm)?'lt':''}`;
 if(f){const q=mfit(f),p=(r,x='')=>`left:${(r[0]*100).toFixed(2)}%;top:${(r[1]*100).toFixed(2)}%;width:${(r[2]*100).toFixed(2)}%;height:${(r[3]*100).toFixed(2)}%;${x}`,rad=Math.max(2,(d.form>3?Math.max(3,pv(d,'display.r',-1)<0?d.r-6:pv(d,'display.r',0)):3)*f.k*q.s),hole=f.cam.filter(c=>c[1]>=f.scr[1]-.01&&c[2]<.6);if(mdk())document.documentElement.style.setProperty('--mw',Math.round(q.w+18)+'px');
  return`<div class="mobx" style="width:${q.w.toFixed(1)}px;height:${q.v.toFixed(1)}px"><div class="mob real ${cl}" style="--mr:${rad.toFixed(1)}px;${os}width:${q.w.toFixed(1)}px;height:${q.H.toFixed(1)}px;background-image:url(${f.u})"><div class="ms" style="${p(f.scr,bg+vs)}">${own&&osE().fx&&!S.mine.off?`<i class="ofx x${osE().fx}"></i>`:''}<div class="msi ${lk?lk.c:''}" style="${lk?lk.s:''}width:${(q.sw/q.z).toFixed(1)}px;height:${(q.sh/q.z).toFixed(1)}px;transform:scale(${q.z.toFixed(3)})">${inner}</div></div>${hole.map(c=>`<i class="mho" style="${p(c)}"></i>`).join('')}${f.keys&&d.form<2?`<div class="mk3" style="${p(f.keys)}">${MKEY.map(k=>`<button data-a="mkey" data-v="${k}" aria-label="${_L[1882]} ${k}"></button>`).join('')}</div>`:''}${f.home?`<button class="mho2" data-a="mkey" data-v="0" aria-label="${_L[1433]}" style="${p(f.home)}"></button>`:''}</div></div>`}
 if(mdk())document.documentElement.style.setProperty('--mw','262px');return`<div class="mob ${cl}" style="--mc:${d?d.col:'#2b2d33'};--mr:${d?clamp(d.r,10,40):24}px;${os}"><div class="ms" style="${bg+vs}">${inner}</div>${key?`<div class="mk2">${MKEY.map(k=>`<button data-a="mkey" data-v="${k}" aria-label="${_L[1882]} ${k}">${k}</button>`).join('')}</div>`:''}</div>`}
/* Alte Handys brauchen länger, bis etwas passiert */
function mwait(f,k=1){const t=mlat()*k*(tutOn()?.35:1)*mfast();if(mld)return 1;if(S.mine?.off){ms_='home';dMob();return 1}mdrain(k);if(t<60){f();return 1}mld=k>1.2?2:1;dMob();setTimeout(()=>{mld=0;if(mvis())f();else if(k>1.2)f(1)},t);return 1}
Object.assign(A,{mob:v=>{if(mdk()&&!v&&!mhid&&!tutOn()){mhid=1;mdock();return 1}ms_=v||'home';mld=0;dMob();return 1},mgo:v=>{mnt=0;aopn++;if(adStop(v)){ade=v;ms_='des';dMob();return 1}foto_=-1;call_=-1;if(v[0]==='a')(S.apn||={})[v.slice(2)]=(S.apn[v.slice(2)]||0)+1;const fast=mf('multi')&&rec.includes(v);if(v!=='home')rec=[v,...rec.filter(q=>q!==v)].slice(0,4);if(fast&&!mld&&!S.mine?.off){mdrain(.3);ms_=v;mst='';dMob();return 1}return mwait(()=>{ms_=v;mst='';dMob();$('dlg').scrollTop=0})},mst:v=>mwait(()=>{mst=v;dMob();const e=mroot().querySelector('.ml');if(e)e.scrollTop=0},1.1),
 /* Zifferntasten: Nummer wählt den Eintrag, 0 geht zurück, * und # blättern */
 mkey:v=>{const s=mroot().querySelector('.ms'),l=s.querySelector('.msh')||s.querySelector('.ml')||s.querySelector('.mhs');if(mld)return 1;if(ms_==='a:8'&&'2468'.includes(v)){snGo({2:'u',4:'l',6:'r',8:'d'}[v]);return 1}if(v==='0'&&mnt)return A.mnot();if(v==='*'||v==='#'){l?.scrollBy({top:v==='#'?90:-90,behavior:'smooth'});return 1}if(v==='0'){s.querySelector('.mbk')?.click();return 1}const b=[...(l||s).querySelectorAll('button')].filter(e=>!e.disabled&&!e.classList.contains('mbk')&&!e.classList.contains('mt')&&!e.classList.contains('mrb'))[v-1];b?.click();return 1},
 mbuy:v=>{const p=mlist().find(q=>String(q.id)===v);if(!p||S.cash<mcost(p))return 1;if(p.me){const q=ph(p.id);if(!q||q.stock<1)return 1;q.stock--}const first=!S.mine;S.cash-=mcost(p);const n={id:p.id,name:p.name,co:p.co,me:p.me?1:0,pr:p.price,bt:100,w:p.w,ov:p.me?p.ov:undefined,sp:p.sp,hi:p.hi,fos:fosOf(p.d)||undefined,d:JSON.parse(JSON.stringify(p.d))};S.own.push(n);if(first)S.mine=n;toast(first?p.name+(" "+_L[1883]):p.name+(" "+_L[1884]));mld=0;if(first)mwelc();ms_=first?'home':'own';head();if(tab==='laden')draw();if(mdk()||$('dlg').open||first)dMob();save();return 1},
 mown:()=>{ms_='own';dMob();return 1},
 mtake:v=>{const p=S.own.find(q=>String(q.id)===v);if(!p||p.off||mld)return 1;S.mine=p;ms_='home';toast((_L[1885]+" ")+p.name);if(mow()){mboot=1;setTimeout(()=>{mboot=0;mre()},1500)}head();dMob();save();return 1},
 msell:v=>{const p=S.own.find(q=>String(q.id)===v);if(!p||p===S.mine)return 1;const g=msell(p);S.own=S.own.filter(q=>q!==p);S.cash+=g;toast(p.name+(" "+_L[1886]+" ")+eur(g));head();if(tab==='laden')draw();dMob();save();return 1},
 mrd:v=>{const q=S.mails.find(q=>q.id===+v);if(q)q.rd=1;head();dMob();save();return 1},mrall:()=>{S.mails.forEach(q=>q.rd=1);head();dMob();save();return 1},
 mopn:v=>mwait(()=>{mid=+v;const m=S.mails.find(q=>q.id===mid);if(m)m.rd=1;ms_='read';head();dMob()},.8),
 mans:v=>{const m=S.mails.find(q=>q.id===mid);if(!m||m.re!==undefined||m.x<S.w)return 1;const o=m.e<0?MW[2+ +v]:EV[m.e](m.k)[2+ +v];if(!o)return 1;m.re=m.o[v];m.ro=o[1]();news(m.ro);head();dMob();save();return 1},
 mord:v=>mwait(q=>{const[i,n]=v.split(':').map(Number),p=ph(i),k=p?order(p,n):0;S.ord=(S.ord||0)+(k?1:0);toast(k?nf(k)+(" "+_L[1887]+" ")+mdays()+(" "+_L[1842]):_L[1011]);head();if(!q)dMob();save()},1.6),
 more:()=>{ms_='order';dMob();return 1}});

/* ---------- Internet: 2005 nur Text, später bunt, dann modern ---------- */
const SITES=[['test',_L[1888],_L[1889]],['news',_L[1890],_L[1891]],['forum',_L[1892],_L[1893]]];
const fname_=k=>NAMES[(S.w*7+k*13)%NAMES.length];
function posts(){const o=[],b=[...act()].sort((p,q)=>q.rate-p.rate)[0],w=S.w/4|0;
 for(const t of S.tr.slice(0,2))o.push((_L[1894]+" ")+tlab(t)+_L[1895]);
 const sg=SEG[w%5],at=AT.find(a=>a[0]===Object.keys(sg.w).sort((x,y)=>sg.w[y]-sg.w[x])[0]);o.push(sg.n+(_L[1896]+" ")+at[1]+'.');
 if(b){const a=attrs(b.d),l=[...AT].sort((x,y)=>a[x[0]]-a[y[0]]);o.push((_L[1897]+" ")+b.name+(_L[1898]+" ")+l.at(-1)[1]+(_L[1899]+" ")+l[0][1]+'.')}
 const i=w%4,n=rivPhones(i,Math.floor(Y())+1)[0];o.push((_L[1900]+" ")+n.name+(" "+_L[593]+" ")+RIV[i].n+(" "+_L[1901]+" ")+P.chip.i[n.d.chip][0]+(" "+_L[467]+" ")+P.camera.i[n.d.camera][0]+'.');
 o.push(Y()<2008?_L[1902]:Y()<2012?_L[1903]:Y()<2030?_L[1904]:_L[1905]);return o}
function webP(){const g=wgen(),s=SITES.find(q=>q[0]===mst),y=Math.floor(Y()),im=p=>g?mini(p):'',back=s?("<button class=\"mbk\" data-a=\"mst\" data-v=\"\" aria-label=\""+_L[1906]+"\"><svg viewBox=\"0 0 24 24\"><path d=\"M15 4l-8 8 8 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/></svg></button>"):mback;let h='';
 if(!s)h=`<h3>${g<2?_L[1907]:_L[1908]}</h3>${SITES.map(q=>`<button class="wl" data-a="mst" data-v="${q[0]}"><b>${q[1]}</b><span>${q[2]}</span></button>`).join('')}`;
 if(mst==='test'){const l=[...act().map(p=>({...p,co:S.name,me:1})),...friends().flatMap(f=>f.l),...[0,1,2,3].flatMap(i=>rivPhones(i))].map(p=>[p,p.rate??rateOf(p.d)]).sort((a,b)=>b[1]-a[1]).slice(0,10);h=`<h3>${_L[1910]} ${y}</h3>${l.map(([p,n],i)=>`<button class="wl wp ${p.me?'me':''}" data-a="see" data-v="${esc(p.id)}">${im(p)}<b>${i+1}. ${esc(p.name)}</b><span>${esc(p.co)} ${_L[1909]} ${nf(n,1)} · ${nf(p.price)} €</span></button>`).join('')}`}
 if(mst==='news'){const q=[{n:S.name,v:S.ms},...RIV.map((r,i)=>({n:r.n,v:S.rs[i]}))].sort((a,b)=>b.v-a.v);h=`<h3>${_L[1911]}</h3><div class="wt">${q.map((r,i)=>`<span>${i+1}. ${esc(r.n)}</span><b>${pct(r.v)}</b>`).join('')}</div><h3>${_L[752]}</h3>${S.news.slice(0,8).map(n=>`<div class="wn"><small>${dat(n.w)}</small>${esc(n.t)}</div>`).join('')||("<p>"+_L[741]+"</p>")}`}
 if(mst==='forum')h=`<h3>${_L[1912]}</h3>${posts().map((t,i)=>`<div class="wn"><small>${fname_(i)}</small>${esc(t)}</div>`).join('')}`;
 return`<div class="mh">${back}<b>${s?s[1]:_L[1117]}</b></div><div class="ml wb w${g}">${h}${g===1?`<p class="wc">${_L[1913]} ${String(4512+S.w*37).padStart(7,'0')}</p>`:''}</div>`}

/* ---------- E-Mails ---------- */
const MW=[_L[1914],_L[1915],[_L[1916],()=>{S.cash+=2000;return _L[1917]}],[_L[1918],()=>{S.cash+=2000;S.brand=clamp(S.brand+1,1,100);return _L[1919]}]];
const addMail=(f,s,t,o,e,k,wk=10)=>{S.mails.unshift({id:S.mid=(S.mid||0)+1,f,s,t,o,e,k,w:now_(),x:S.w+wk});S.mails.length=Math.min(S.mails.length,30);nton();head()};
function mwelc(){addMail(_L[1920],MW[0],MW[1],[MW[2][0],MW[3][0]],-1,0,9999)}
/* Absender zu den Ereignissen in EV, gleiche Reihenfolge */
const EF=[_L[1921],_L[1922],_L[1923],_L[1924],_L[1925],_L[1926],_L[1927]];
const top1=()=>[...act()].sort((a,b)=>b.last-a.last)[0];
const EX=[[_L[1928],()=>{const p=top1(),n=Math.round(Math.max(40,p.dem*1.5)/10)*10,pr=Math.round(p.price*.88);return[(_L[1929]+" ")+nf(n)+' × '+p.name,(_L[1930]+" ")+nf(n)+(" "+_L[1931]+" ")+nf(pr)+(" "+_L[1932]),[_L[1933],()=>{const q=top1();if(!q)return _L[1934];const k=Math.min(q.stock,n);q.stock-=k;q.sold+=k;S.units+=k;q.rev+=k*pr;q.mx[2][0]+=k;S.cash+=k*pr;S.rev+=k*pr;return k?nf(k)+(" "+_L[1935]+" ")+eur(k*pr)+(" "+_L[461]):_L[1936]}],[_L[932],()=>_L[1937]]]},()=>act().length>0],
 [_L[1938],()=>[_L[1939],_L[1940],[_L[1941],()=>{S.brand=clamp(S.brand+2,1,100);return _L[1942]}],[_L[1943],()=>{const g=Math.random()<.5;S.brand=clamp(S.brand+(g?5:-3),1,100);return g?_L[1944]:_L[1945]}]],()=>1],
 [_L[1946],()=>{const p=top1();return[(_L[1947]+" ")+p.name+(" "+_L[1948]),_L[1949],[_L[1950],()=>{S.cash-=p.price;S.brand=clamp(S.brand+2,1,100);return _L[1951]}],[_L[1952],()=>{S.brand=clamp(S.brand+(Math.random()<.6?1:-1),1,100);return _L[1953]}]]},()=>act().length>0],
 [_L[1954],()=>[_L[1955],_L[1956],[_L[504],()=>_L[1957]],[_L[1958],()=>{const k=Math.min(Math.max(0,S.cash)*.02,5e5);S.cash-=k;return (_L[1959]+" ")+eur(k)+(" "+_L[1960])}]],()=>1],
 [_L[1961],()=>{const n=Math.floor(S.rp*.3),g=Math.round(n*ppay()*1.6);return[_L[1962],(_L[958]+" ")+nf(n)+(" "+_L[1963]+" ")+eur(g)+_L[1964],[_L[984],()=>{const k=Math.min(n,S.rp);S.rp-=k;S.cash+=g*(n?k/n:0);return _L[1965]}],[_L[1966],()=>_L[1967]]]},()=>S.rp>20],
 [_L[1968],()=>{const r=Math.random()*3|0,n=pick(NAMES);return[n+(" "+_L[1969]),(_L[1970]+" ")+[_L[383],_L[385],_L[387]][r]+(" "+_L[1971]),[_L[1972],()=>{S.cand.unshift({id:++S.pid,n,r,k:5});return n+(" "+_L[1973])}],[_L[1974],()=>n+(" "+_L[1975])]]},()=>1],
  [()=>RIV[S.w%4].n,()=>{const i=S.w%4,r=rivPhones(i)[0];return[_L[1976],(_L[1977]+" ")+r.name+(" "+_L[1978]),[_L[1979],()=>{act().forEach(p=>p.hype=Math.min(.7,p.hype+.06));return _L[1980]}],[_L[1981],()=>{S.brand=clamp(S.brand+1,1,100);return _L[1982]}]]},()=>S.ms>.01],
 /* Kommt nur nach einem Angriff */
 [_L[1152],()=>{const c=Math.max(2e4,Math.round(oupc()*.25/1e3)*1e3);return[_L[1983],(_L[1984]+" ")+S.os.n+(" "+_L[1985]),[_L[1986]+eur(c)+')',()=>{S.cash-=c;S.sec.p=clamp(S.sec.p+35,0,100);S.brand=clamp(S.brand+2,1,100);return _L[1987]}],[_L[1988],()=>{S.brand=clamp(S.brand+1,1,100);S.sec.p=clamp(S.sec.p+8,0,100);return _L[1989]}]]},()=>0]];
/* Werte einer Mail liegen in k, damit Antworten auch nach dem Laden stimmen */
const EVN=EV.length;EX.forEach(x=>EV.push(k=>{const m=k&&k.sd!==undefined?k.sd:0;return evSeed(m,x[1])}));
function evSeed(sd,f){const o=Math.random;let z=sd||1;Math.random=()=>(z=z*16807%2147483647)/2147483647;let r;try{r=f()}finally{Math.random=o}return r}
function mailEv(){let i,n=0;do i=Math.random()*EV.length|0;while(n++<60&&(i===5&&!S.res.length||i<EVN&&!act().length||i>=EVN&&!EX[i-EVN][2]()||i===S.lastev));S.lastev=i;const k=i<EVN?scale():{sd:1+Math.random()*2e9|0},e=EV[i](k),f=i<EVN?EF[i]:EX[i-EVN][0];
 addMail(typeof f==='function'?f():f,e[0],e[1],e.slice(2).map(o=>o[0]),i,k);if(!S.set.dnd)toast((_L[1990]+" ")+e[0])}
function event(){S.ev=5+Math.random()*8|0;if(!S.mine)return;mailEv()}
/* Ein eigenes Modell in der Tasche ist Werbung */
function mobWeek(){if(S.mine?.me&&S.brand<60)S.brand=clamp(S.brand+.12,1,100);if(S.mine&&pst(S.mine.d)>1&&!S.mine.om){S.mine.om=1;toast((_L[1991]+" ")+S.mine.name+(" "+_L[1823]))}}

/* ---------- Tutorial ---------- */
/* Jeder Schritt: Titel, Text, Ziel auf dem Bildschirm, fertig wenn. Nur das Ziel lässt sich antippen. */
const Q1=q=>{const e=typeof q==='string'?document.querySelector(q):q;return e&&e.getClientRects().length?e:null},inD=q=>$('dlg').open?Q1('#dlg '+q):null,inM=q=>mvis()?Q1((mdk()?'#mobd ':'#dlg ')+q):null;
const goTab=t=>Q1(`#tabs [data-v=${t}]`),at=t=>tab===t&&pop;
let tsn='';
const TUT=[
 {t:_L[1992],x:()=>_L[1993],b:_L[1994]},
 {t:_L[1995],x:()=>_L[1996],s:()=>Q1('#labels [data-l=team]')||goTab('team'),d:()=>at('team')},
 {t:_L[611],x:()=>(_L[1997]+" ")+Math.min(3,seats())+(" "+_L[1998]),s:()=>at('team')?Q1('#teamc .plan'):goTab('team'),d:()=>seats()>=3,p:()=>{tools.team='desk';sel=''}},
 {t:_L[625],x:()=>{const r=[1,0,2].find(r=>!S.team.some(p=>p.r===r));return[_L[1999],_L[2000],_L[2001]][r]||''},s:()=>{if(!at('team'))return goTab('team');const r=[1,0,2].find(r=>!S.team.some(p=>p.r===r)),c=S.cand.find(p=>p.r===r);return c&&Q1(`#teamc [data-a=hire][data-v="${c.id}"]`)},d:()=>[0,1,2].every(r=>S.team.some(p=>p.r===r)),p:()=>{for(const r of[0,1,2])if(!S.team.some(p=>p.r===r)&&!S.cand.some(p=>p.r===r))S.cand.push({id:++S.pid,n:pick(NAMES),r,k:2})}},
 {t:_L[2002],x:()=>_L[2003],s:()=>inM('.ml')||(mvis()?null:Q1('#mob')),d:()=>!!S.mine},
 {t:_L[2004],x:()=>ms_==='read'&&mvis()?_L[2005]:_L[2006],s:()=>!mvis()?Q1('#mob'):ms_==='read'?inM('.ml'):ms_==='mail'?inM('.mm'):ms_==='home'?inM('[data-v=mail]'):inM('.mbk'),d:()=>S.mails.every(m=>m.e!==-1||m.re!==undefined)},
 {t:_L[966],x:()=>mdk()?_L[2007]:_L[2008],get b(){return mdk()?_L[665]:''},s:()=>inD('[data-a=shut]'),d:()=>!mdk()&&!$('dlg').open},
 {t:_L[2009],x:()=>_L[2010],s:()=>goTab('werk'),d:()=>at('werk')},
 {t:_L[2011],x:()=>_L[2012],s:()=>at('werk')?Q1('#panel .pbox'):goTab('werk'),d:()=>tsn&&JSON.stringify(S.d)!==tsn,p:()=>{part='teile';ptc='back';tsn=JSON.stringify(S.d);draw();W3?.view('b')}},
 {t:_L[51],x:()=>hasTone('ring',S.d.ring)?_L[2013]:part==='tone'?_L[2014]:_L[2015],s:()=>!at('werk')?goTab('werk'):part!=='tone'?Q1('#panel [data-a=part_][data-v=tone]'):[...document.querySelectorAll('#panel .opt')][hasTone('ring',S.d.ring)?1:0],d:()=>hasTone('ring',S.d.ring)&&hasTone('noti',S.d.noti)},
 {t:_L[559],x:()=>dk==='dev'&&$('dlg').open?_L[2016]:_L[2017],s:()=>$('dlg').open?inD('#dc'):at('werk')?Q1('#go .b'):goTab('werk'),d:()=>!!S.proj||S.phones.length>0,f:1},
 {t:_L[813],x:()=>!at('laden')?_L[2018]:!stn('kasse')?tools.laden!=='kasse'?_L[2019]:_L[2020]:tools.laden!=='regal'?_L[2021]:_L[2022],s:()=>{if(!at('laden'))return goTab('laden');const k=stn('kasse')?'regal':'kasse';return tools.laden!==k?Q1(`#ladenc [data-a=tool][data-v=${k}]`):Q1('#ladenc .plan')},d:()=>stn('kasse')>0&&slots().length>0},
 {t:_L[2023],x:()=>at('lab_')?_L[2024]:_L[2025],s:()=>at('lab_')?Q1([...document.querySelectorAll('#labc .nd.next .b:not([disabled])')][0]):goTab('lab_'),d:()=>S.res.length>0||S.nres>0},
 {t:_L[2026],x:()=>{const j=S.proj;return j&&j.left>0?(_L[2027]+" ")+Math.round((1-j.left/j.all)*100)+(" "+_L[2028]):_L[2029]},s:()=>Q1('#speed'),d:()=>!S.proj||S.proj.left<=0,run:1,p:()=>{if(tab!=='firma'){tab='firma';pop=false}S.speed=3;draw()}},
 {t:_L[2030],x:()=>$('dlg').open?_L[2031]:_L[2032],s:()=>$('dlg').open?inD('#dc'):at('markt')?Q1('#markt_ [data-a=launch]'):goTab('markt'),d:()=>S.phones.length>0,f:1},
 {t:_L[2033],x:()=>_L[2034],s:()=>inD('#dc'),d:()=>!$('dlg').open},
 {t:_L[2035],x:()=>!mvis()?_L[2036]:ms_==='shop'?_L[2037]:_L[2038],p:()=>{ms_='home';const p=act()[0];if(p){p.stock=Math.max(1,p.stock);if(S.cash<p.price)S.cash=p.price+500}if(mdk())dMob()},s:()=>!mvis()?Q1('#mob'):ms_==='shop'?inM('[data-a=mbuy]'):ms_==='home'?inM('[data-v=shop]'):inM('.mbk'),d:()=>S.own.some(p=>p.me)},
 {t:_L[1855],x:()=>_L[2039],s:()=>!mvis()?Q1('#mob'):ms_==='own'?inM('[data-a=mtake]'):ms_==='home'?inM('[data-v=own]'):inM('.mbk'),d:()=>!!S.mine?.me},
 {t:_L[2040],x:()=>_L[2041],p:()=>{ms_='home';if(mdk())dMob()},s:()=>!mvis()?Q1('#mob'):ms_==='order'?inM('.ml'):ms_==='home'?inM('[data-v=order]'):inM('.mbk'),d:()=>mvis()&&ms_==='order'&&!mld},
 {t:_L[2042],x:()=>_L[2043],b:_L[2044],e:()=>{S.cash+=10000;S.speed=1;shut()}}];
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
 const h=`<div id="tb"><small>${_L[2045]} ${S.tut+1} ${_L[593]} ${TUT.length}</small><b>${q.t}</b><p>${q.x()}</p>${q.b?`<button class="b" id="tnext">${q.b}</button>`:''}</div>`;if(h!==tkey||!$('tb')){tkey=h;$('tw').innerHTML=loc(h);tgt?.scrollIntoView?.({block:'nearest'})}
 const H=$('th'),B=$('tb'),W=innerWidth,V=innerHeight;if(tgt&&!q.b){let r=tgt.getBoundingClientRect();let t=r.top,b=r.bottom;for(const pb of[tgt.closest('.ml,.mhs'),tgt.closest('#pbody,#dlg')]){if(!pb)continue;const c=pb.getBoundingClientRect();if(b<c.top+20||t>c.bottom-20){tgt.scrollIntoView({block:'center'});r=tgt.getBoundingClientRect();t=r.top;b=r.bottom}t=Math.max(t,c.top);b=Math.min(b,c.bottom)}
  H.style.cssText=`left:${r.left-5}px;top:${t-5}px;width:${r.width+10}px;height:${Math.max(0,b-t)+10}px`;const bw=B.offsetWidth,bh=B.offsetHeight;let x=clamp(r.left+r.width/2-bw/2,8,W-bw-8),y=V-b>bh+24?b+16:t>bh+24?t-bh-16:0;if(!y){/* kein Platz darüber oder darunter */if(r.left>bw+24){y=clamp(t+20,8,V-bh-8);x=r.left-bw-16}else if(W-r.right>bw+24){y=clamp(t+20,8,V-bh-8);x=r.right+16}else y=8}const D=$('dlg'),full=D.open&&(y===8||y===V-bh-8)&&r.left<=bw+24;if(D.open){const pt=full?bh+16+'px':'';if(D.style.paddingTop!==pt)D.style.paddingTop=pt;if(full){y=D.getBoundingClientRect().top+8;x=(W-bw)/2}}B.style.cssText=`left:${x}px;top:${y}px`}
 else{H.style.cssText=`left:${W/2}px;top:${V/2}px;width:0;height:0`;B.style.cssText=`left:${(W-B.offsetWidth)/2}px;top:${(V-B.offsetHeight)/2}px`}}
const tutOk=e=>{const n=e.target;if(!(n instanceof Element))return false;if(n.closest('#tut'))return true;const q=TUT[S.tut];if(!tgt||q.b)return false;return tgt===n||tgt.contains(n)};
for(const ev of['click','dblclick'])document.addEventListener(ev,e=>{if(!tutOn())return;if(e.target.closest?.('#tnext')){e.stopPropagation();const q=TUT[S.tut];q.e?.();S.tut++;save();tutTick();draw();return}if(!tutOk(e)){e.stopPropagation();e.preventDefault();const b=$('tb');b?.classList.remove('sk2');void b?.offsetWidth;b?.classList.add('sk2')}else setTimeout(tutTick,30)},true);
document.addEventListener('keydown',e=>{if(!tutOn())return;if(e.key==='Escape'||e.code==='Space'&&e.target===document.body){e.preventDefault();e.stopPropagation()}},true);
$('dlg').addEventListener('cancel',e=>{if(tutOn())e.preventDefault()},true);
setInterval(tutTick,140);
