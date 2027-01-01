/* Mehrspieler ohne Konto für die eigene Webseite (zum Beispiel GitHub Pages).
   Die Browser verbinden sich direkt über WebRTC. Der PeerJS-Server hilft nur beim Finden über den Code.
   Wer den Code zuerst nutzt, vermittelt für alle; geht er, übernimmt ein anderer Spieler. */
const WEB=!window.claude;
/* Eigener PeerJS-Server: hier { host, port, path, secure } eintragen. Leer = kostenloser öffentlicher Server. */
const PEER_OPT=window.PEER_OPT||{};
const webRoom=(()=>{let lib=null;const need=()=>lib||=new Promise((ok,no)=>{if(window.Peer)return ok();const s=document.createElement('script');s.src='peerjs.min.js';s.onload=()=>ok();s.onerror=()=>{lib=null;no({code:'net'})};document.head.append(s)});
 const MAX=12,wait=ms=>new Promise(r=>setTimeout(r,ms));
 async function join(name){await need();const hid='handyboss-'+name,subs=new Set;let peer=null,hub=false,up=null,dead=false,mine=null,busy=null,ids=0;
  /* others: was die anderen gerade zeigen. Beim Vermittler nach Verbindung, sonst die Liste von ihm. */
  let others=new Map;const conns=new Map;
  const emit=()=>{const p=[...others.values()].filter(q=>q.p).map(q=>({kind:'viewer',sameTab:false,presence:q.p}));subs.forEach(f=>f.cb({peers:p}))};
  const fail=e=>subs.forEach(f=>f.er?.(e));
  const okMsg=m=>m&&typeof m==='object'&&JSON.stringify(m).length<9000;
  /* Vermittler schickt jedem die Liste der übrigen Spieler */
  let bt=0;const cast=()=>{if(bt||!hub)return;bt=setTimeout(()=>{bt=0;for(const[id,c]of conns)if(c.open){const l=[...(mine?[['hub',mine]]:[]),...[...others].filter(([k,q])=>k!==id&&q.p).map(([k,q])=>[k,q.p])];try{c.send({l})}catch{}}},120)};
  const open_=(id)=>new Promise((ok,no)=>{const p=id?new Peer(id,PEER_OPT):new Peer(PEER_OPT);let d=0;const t=setTimeout(()=>{if(!d){d=1;p.destroy();no({code:'net'})}},15000);p.on('open',()=>{if(!d){d=1;clearTimeout(t);ok(p)}});p.on('error',e=>{if(!d){d=1;clearTimeout(t);p.destroy();no({code:e.type==='unavailable-id'?'taken':'net'})}});p.on('disconnected',()=>{if(!dead&&!p.destroyed)setTimeout(()=>{if(!dead&&!p.destroyed&&p.disconnected)try{p.reconnect()}catch{}},2000)})});
  function serve(p){hub=true;up=null;others=new Map;p.on('connection',c=>{if(conns.size>=MAX)return c.on('open',()=>c.close());const id='p'+(++ids);conns.set(id,c);others.set(id,{p:null,t:Date.now()});const bye=()=>{if(conns.get(id)!==c)return;conns.delete(id);others.delete(id);emit();cast()};
    c.on('open',cast);c.on('data',m=>{if(!okMsg(m))return;const q=others.get(id);if(!q)return;q.t=Date.now();if(m.d){q.p=m.d;emit();cast()}});c.on('close',bye);c.on('error',bye);c.bye=bye})}
  /* Als Gast verbinden. Ergebnis: true, oder false wenn es den Raum noch nicht gibt */
  const guest=p=>new Promise((ok,no)=>{const c=p.connect(hid,{reliable:true});let d=0;const end=v=>{if(!d){d=1;clearTimeout(t);p.off('error',er);ok(v)}},t=setTimeout(()=>{if(!d){c.close();end(false)}},9000),er=e=>{if(e.type==='peer-unavailable')end(false);else if(!d){d=1;clearTimeout(t);no({code:'net'})}};p.on('error',er);
    c.on('open',()=>{up=c;c.last=Date.now();hub=false;if(mine)c.send({d:mine});end(true)});c.on('data',m=>{c.last=Date.now();if(m&&Array.isArray(m.l)&&JSON.stringify(m).length<9000*MAX){others=new Map(m.l.slice(0,MAX).filter(q=>Array.isArray(q)&&q[1]&&typeof q[1]==='object').map(q=>[String(q[0]),{p:q[1]}]));emit()}});const lost=()=>{if(up===c){up=null;again()}};c.on('close',lost);c.on('error',lost)});
  async function connect(){for(let k=0;k<5&&!dead;k++){peer=await open_();if(dead)return peer.destroy();if(await guest(peer))return;peer.destroy();if(dead)return;try{const p=await open_(hid);if(dead)return p.destroy();peer=p;serve(p);return}catch(e){if(e.code!=='taken')throw e;await wait(400+Math.random()*1200)}}if(!dead)throw{code:'net'}}
  /* Vermittler weg: neu verbinden, der Schnellste übernimmt */
  async function again(){if(dead||busy)return;busy=1;for(let k=0;k<4&&!dead;k++){try{peer?.destroy()}catch{}await wait(300+Math.random()*1700);try{await connect();busy=null;if(hub){others=new Map;emit()}return}catch{}}busy=null;if(!dead)fail({code:'net'})}
  await connect();
  const tick=setInterval(()=>{if(hub){const n=Date.now();for(const[id,q]of others)if(n-q.t>10000){const c=conns.get(id);c?.bye?.();try{c?.close()}catch{}}for(const c of conns.values())if(c.open)try{c.send({k:1})}catch{}}else if(up){try{up.send({k:1})}catch{}if(Date.now()-up.last>10000){const c=up;up=null;try{c.close()}catch{}again()}}},2500);
  const bye=()=>room.leave();addEventListener('pagehide',bye);
  const room={presence:async d=>{mine=d;if(hub)cast();else if(up?.open)up.send({d})},onPeers(cb,er){const f={cb,er};subs.add(f);setTimeout(emit);return()=>subs.delete(f)},leave:async()=>{if(dead)return;dead=true;clearInterval(tick);removeEventListener('pagehide',bye);for(const c of conns.values())try{c.close()}catch{}try{up?.close()}catch{}setTimeout(()=>{try{peer?.destroy()}catch{}},150)},get hub(){return hub}};
  return room}
 return{join}})();
