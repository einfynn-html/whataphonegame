// Zieht alle sichtbaren Texte aus den Quellen. Modus: list | build
const fs=require('fs'),ac=require('acorn'),w=require('acorn-walk'),mode=process.argv[2];
const html=fs.readFileSync('../index-quelle.html','utf8'),parts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>({s:m.index+8,t:m[1]}));
const files={};parts.forEach((p,i)=>files['inline'+i]=p.t);for(const f of['world','os','ospaint','trends','mp','plus','mobil','net'])files[f]=fs.readFileSync('../'+f+'.js','utf8');
const L=/[A-Za-zÄÖÜäöüß]/,AT=/(aria-label|title|placeholder|alt)="$/;
const T=fs.existsSync('en.json')?JSON.parse(fs.readFileSync('en.json')):{};const IGN=new Set(fs.existsSync('ign.json')?JSON.parse(fs.readFileSync('ign.json')):[]);
const found=new Map,ids=[];const idx=new Map;const id=t=>{if(!idx.has(t)){idx.set(t,ids.length);ids.push(t)}return idx.get(t)};
// segmente in einem HTML-Stück finden; st = Zustand zwischen den Stücken
function segs(txt,st){const out=[];let i=0,b=0;const flush=(e,k)=>{if(e>b)out.push([b,e,k])};while(i<txt.length){const c=txt[i];if(st.m==='t'){if(c==='<'&&/[a-zA-Z/!]/.test(txt[i+1]||'')){flush(i,'t');st.m='g';st.buf='';}}else if(st.m==='g'){st.buf=(st.buf+c).slice(-30);if(c==='"'){st.m=AT.test(st.buf)?'a':'q';b=i+1}else if(c==='>'){st.m='t';b=i+1}}else if(st.m==='a'||st.m==='q'){if(c==='"'){if(st.m==='a')flush(i,'a');st.m='g';st.buf=''}}i++}
 if(st.m==='t'||st.m==='a')flush(txt.length,st.m);return out}
const trim=(s)=>{const a=s.match(/^\s*/)[0].length,b=s.match(/\s*$/)[0].length;return[a,s.length-b]};
const out={};
for(const[f,src]of Object.entries(files)){const ast=ac.parse(src,{ecmaVersion:2023,ranges:true}),rep=[];const keys=new Set;
 w.full(ast,n=>{if(n.type==='Property'&&!n.computed)keys.add(n.key.start)});
 const reg=(t,ctx)=>{const[a,b]=trim(t);const s=t.slice(a,b);if(!s||!L.test(s)&&!/^%/.test(s))return null;if(!found.has(s))found.set(s,f+':'+ctx);return[a,b,s]};
 const tr=s=>!IGN.has(s)&&T[s]!==undefined;
 w.full(ast,n=>{if(n.type==='Literal'&&typeof n.value==='string'&&!keys.has(n.start)){const v=n.value,isH=/<[a-z/]/i.test(v);if(isH){const st={m:'t',buf:''};let o='',p=0,ch=0;for(const[a,b]of segs(v,st)){const r=reg(v.slice(a,b),'h');if(r&&tr(r[2])){const A=a+r[0],B=a+r[1];o+=JSON.stringify(v.slice(p,A))+'+_L['+id(r[2])+']+';p=B;ch=1}}if(ch)rep.push([n.start,n.end,'('+o+JSON.stringify(v.slice(p))+')'])}
   else{const r=reg(v,'s');if(r&&tr(r[2])){const pre=v.slice(0,r[0]),po=v.slice(r[1]);let e='_L['+id(r[2])+']';if(pre||po)e='('+(pre?JSON.stringify(pre)+'+':'')+e+(po?'+'+JSON.stringify(po):'')+')';rep.push([n.start,n.end,e])}}}
  if(n.type==='TemplateLiteral'){const st={m:'t',buf:''};n.quasis.forEach(q=>{const raw=q.value.raw;for(const[a,b]of segs(raw,st)){const r=reg(raw.slice(a,b),'t');if(r&&tr(r[2]))rep.push([q.start+a+r[0],q.start+a+r[1],'${_L['+id(r[2])+']}'])}})}});
 rep.sort((a,b)=>b[0]-a[0]);let s=src,lim=1e9;for(let[a,b,t]of rep){if(b>lim)continue;if(t[0]==='_'||t[0]==='('){if(/[\w$]/.test(s[a-1]||'')&&t[0]==='_'||/\w/.test(s[a-1]||'')&&t[0]==='(')t=' '+t;if(/\w/.test(s[b]||''))t+=' '}s=s.slice(0,a)+t+s.slice(b);lim=a}out[f]=s}
if(mode==='list'){const all=[...found].filter(([s])=>!IGN.has(s)&&T[s]===undefined);fs.writeFileSync('todo.json',JSON.stringify(all));console.log(all.length);}
if(mode==='build'){const D='../out/';fs.mkdirSync(D,{recursive:true});let h=html;[...parts].map((p,i)=>[p,i]).reverse().forEach(([p,i])=>{h=h.slice(0,p.s)+out['inline'+i]+h.slice(p.s+p.t.length)});
 for(const k of['world','os','ospaint','trends','mp','plus','mobil','net'])fs.writeFileSync(D+k+'.js',out[k]);
 h=h.replace('<script>','<script src="lang.js"></script>\n<script>');fs.writeFileSync(D+'index.html',h);
 fs.writeFileSync(D+'lang.js','/* Texte in beiden Sprachen, automatisch erzeugt */\nlet LNG=\'en\';try{LNG=localStorage.getItem(\'hb_lang\')===\'de\'?\'de\':\'en\'}catch{}\ndocument.documentElement.lang=LNG;globalThis.LNG_=LNG;\nconst _L=LNG===\'de\'?'+JSON.stringify(ids)+':'+JSON.stringify(ids.map(s=>T[s]))+';\n');console.log('texte',ids.length,'offen',[...found.keys()].filter(s=>!IGN.has(s)&&T[s]===undefined).length)}
