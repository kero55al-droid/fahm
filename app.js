'use strict';
/* ===== icons ===== */
const I={
 book:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10.5 5 8.6 4.4 6 4.4H4v13.2h2.4c2.4 0 4.2.6 5.6 2 1.4-1.4 3.2-2 5.6-2H20V4.4h-2c-2.6 0-4.5.6-6 2.1z"/><path d="M12 6.5v13.1"/></svg>',
 note:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v8L15.5 20h-10A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 13.5h-3.5A1.5 1.5 0 0 0 15 15v5"/></svg>',
 text:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#2c6b4c" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M4 11h16M4 16h10"/></svg>',
 exp:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#2c6b4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.4.3.5.7.5 1.1h6c0-.4.1-.8.5-1.1A6 6 0 0 0 12 3z"/></svg>',
 words:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#2c6b4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h7M7.5 6v12M4 18h7"/><path d="M14 6h6M17 6v12M14 18h6"/></svg>',
 hist:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#2c6b4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M5 20V9l7-5 7 5v11"/><path d="M10 20v-5h4v5"/></svg>',
 link:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#2c6b4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 14.5 14.5 9.5"/><path d="M11 7l1.6-1.6a3.6 3.6 0 0 1 5.1 5.1L16 12"/><path d="M13 17l-1.6 1.6a3.6 3.6 0 0 1-5.1-5.1L8 12"/></svg>',
 vis:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#2c6b4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 14l4.5-4 4 3.5L15 10l6 5"/><circle cx="9" cy="8" r="1.4"/></svg>',
 copy:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#2c6b4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5.5A1.5 1.5 0 0 0 13.5 4H6a2 2 0 0 0-2 2v7.5A1.5 1.5 0 0 0 5.5 15"/></svg>',
 pencil:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#2c6b4c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10-10a2.5 2.5 0 0 0-3.5-3.5L4.5 16.5z"/><path d="M14 7.5 16.5 10"/></svg>',
 flag:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#8f3f33" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V4"/><path d="M6 5h11l-1.6 3.5L17 12H6z"/></svg>',
 trash:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#8f3f33" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>',
 back:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6l6 6-6 6"/></svg>'
};

/* ===== helpers ===== */
const AR='٠١٢٣٤٥٦٧٨٩';
const ar=n=>String(n).replace(/\d/g,d=>AR[+d]);
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const esc=s=>String(s).replace(/\*\*/g,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s);

const NT_START=39;
const TEXT_FILES=[[0,11,'b1.json'],[12,22,'b2.json'],[23,38,'b3.json'],[39,65,'b4.json']];
const STUDY_BOOKS={39:'متى',42:'يوحنا',56:'فليمون'};
const STUDY_COVER={39:17,42:15,56:1};

/* ===== state & storage ===== */
const LS={notes:'fahm.notes.v1',flags:'fahm.flags.v1',pos:'fahm.pos.v1',colors:'fahm.colors.v1',fs:'fahm.fs.v1'};
const store={
  notes:JSON.parse(localStorage.getItem(LS.notes)||'{}'),
  flags:JSON.parse(localStorage.getItem(LS.flags)||'{}'),
  colors:JSON.parse(localStorage.getItem(LS.colors)||'{}'),
  fs:Math.min(1.6,Math.max(0.85,+(localStorage.getItem(LS.fs)||1)||1)),
  save(){try{localStorage.setItem(LS.notes,JSON.stringify(this.notes));localStorage.setItem(LS.flags,JSON.stringify(this.flags));localStorage.setItem(LS.colors,JSON.stringify(this.colors));}catch(e){}},
  saveFs(){try{localStorage.setItem(LS.fs,String(this.fs));}catch(e){}}
};
const COLORS=[
  {id:'y',name:'أصفر',tint:'rgba(246,206,84,.42)'},
  {id:'g',name:'أخضر',tint:'rgba(122,192,132,.38)'},
  {id:'b',name:'أزرق',tint:'rgba(112,166,226,.36)'},
  {id:'p',name:'وردي',tint:'rgba(226,142,172,.34)'},
  {id:'o',name:'برتقالي',tint:'rgba(240,162,92,.34)'},
  {id:'v',name:'بنفسجي',tint:'rgba(162,138,216,.32)'}
];
const tintOf=id=>{const c=COLORS.find(x=>x.id===id);return c?c.tint:'';};
function applyFont(){document.documentElement.style.setProperty('--fs',String(store.fs));}
function bumpFont(d){
  const before=store.fs;
  store.fs=Math.min(1.6,Math.max(0.85,Math.round((store.fs+d)*100)/100));
  store.saveFs();applyFont();
  if(store.fs===before)toast(d>0?'الخط بأكبر حجم':'الخط بأصغر حجم');
}
const state={tab:'bible',mode:'home',b:null,c:null,ot:'nt',scrollV:null};
const cache={text:{},study:null,rest:null,vis:null};

/* ===== data ===== */
async function loadText(b){
  if(cache.text[b])return cache.text[b];
  const f=TEXT_FILES.find(([s,e])=>b>=s&&b<=e);
  const r=await fetch(f[2]); const d=await r.json();
  d.books.forEach((bk,i)=>cache.text[d.start+i]=bk);
  return cache.text[b];
}
async function loadStudy(){
  if(cache.study)return cache.study;
  const out={};
  try{const r=await fetch('study.json'); Object.assign(out,await r.json());}catch(e){}
  try{
    const ri=await fetch('studyidx.json'); const idx=await ri.json();
    const files=[...new Set([].concat(...Object.values(idx)))];
    const parts=await Promise.all(files.map(f=>fetch(f).then(r=>r.ok?r.json():null).catch(()=>null)));
    parts.forEach(p=>{if(p)for(const b in p)out[b]=Object.assign(out[b]||{},p[b]);});
  }catch(e){}
  cache.study=out; return cache.study;
}
async function loadStudyFor(b,c){
  cache.studyB=cache.studyB||{};
  if(cache.studyB[b]&&(!c||cache.studyB[b][String(c)]))return cache.studyB[b];
  let base=null;
  try{const r=await fetch('study.json'); base=await r.json();}catch(e){}
  let out={};
  if(base&&base[b])Object.assign(out,base[b]);
  try{
    const ri=await fetch('studyidx.json'); const idx=await ri.json();
    const parts=(idx[b]||[]).filter(p=>!c||(p.c&&c>=p.c[0]&&c<=p.c[1]));
    const files=parts.map(p=>p.f);
    const got=await Promise.all(files.map(f=>fetch(f).then(r=>r.ok?r.json():null).catch(()=>null)));
    got.forEach(p=>{if(p&&p[b])Object.assign(out,p[b]);});
  }catch(e){}
  cache.studyB[b]=Object.assign(cache.studyB[b]||{},out); return cache.studyB[b];
}
async function loadRest(){
  if(cache.rest)return cache.rest;
  const r=await fetch('rest.json'); cache.rest=await r.json(); return cache.rest;
}
function studyFor(b,c){
  const s=(cache.studyB&&cache.studyB[b])||(cache.study&&cache.study[b]); if(!s)return null; return s[String(c)]||null;
}
function restFor(b,c){ const r=cache.rest&&cache.rest[b]; return r?(r[String(c)]||null):null; }

/* ===== reference label ===== */
function refNum(c,v1,v2){let n=`${ar(c)}:${ar(v1)}`;if(v2&&v2>v1)n+=`-${ar(v2)}`;return n;}
function refLabel(b,c,v1,v2){return `${BOOKS[b].n} ${refNum(c,v1,v2)}`;}
/* display version: LTR-isolated number so chapter stays before verse on screen */
function refHTML(b,c,v1,v2){
  return `<span class="bk">${esc(BOOKS[b].n)}</span> <span class="num" dir="ltr">${refNum(c,v1,v2)}</span>`;
}

/* ===== navigation ===== */
function go(hash,replace){
  if(replace)history.replaceState({},'',hash);else history.pushState({},'',hash);
  route();
}
function parseHash(){
  const h=location.hash.replace(/^#\/?/,'').split('?')[0];
  if(!h)return{tab:'bible',mode:'home'};
  const p=h.split('/').filter(Boolean);
  if(p[0]==='notes')return{tab:'notes',mode:'notes'};
  if(p[0]==='ask')return{tab:'ask',mode:'ask'};
  if(p[0]==='g'&&p[1]!=null)return{tab:'bible',mode:'guide',b:+p[1],c:+p[2],v:+(p[3]||1)};
  if(p[0]==='b'&&p[1]!=null){
    const b=+p[1];
    if(p[3]!=null)return{tab:'bible',mode:'verse',b,c:+p[2],v:+p[3]};
    if(p[2]!=null)return{tab:'bible',mode:'chapter',b,c:+p[2]};
    return{tab:'bible',mode:'chapters',b};
  }
  return{tab:'bible',mode:'home'};
}
async function route(){
  const s=parseHash();
  state.tab=s.tab; state.mode=s.mode; state.b=s.b; state.c=s.c;
  renderTabs();
  if(s.mode==='ask')return renderAsk();
  if(s.mode==='notes')return renderNotes();
  if(s.mode==='home')return renderHome();
  if(s.mode==='chapters')return renderChapters(s.b);
  if(s.mode==='chapter')return renderChapter(s.b,s.c);
  if(s.mode!=='guide'&&(typeof AUD!=='undefined')&&(AUD.on||AUD.el))stopAud();
  if(s.mode==='guide')return renderGuide(s.b,s.c,s.v);
  if(s.mode==='verse')return renderVerse(s.b,s.c,s.v);
}

/* ===== header ===== */
function renderTabs(){
  document.querySelectorAll('nav.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.tab===state.tab));
}
function setHeader(title,sub,back){
  $('#htitle').textContent=title||'';
  const bb=$('#hback');
  if(back){bb.style.display='grid';bb.onclick=()=>goBack();}else{bb.style.display='none';}
}

function fontButtons(){
  let g=document.getElementById('fontctl');
  if(!g){
    g=el('div','fontctl');g.id='fontctl';
    g.innerHTML='<button aria-label="تكبير الخط">أ<span class="pm">+</span></button><button aria-label="تصغير الخط">أ<span class="pm">−</span></button>';
    document.querySelector('header .hrow').appendChild(g);
    const bs=g.querySelectorAll('button');
    bs[0].onclick=()=>bumpFont(.08);bs[1].onclick=()=>bumpFont(-.08);
  }
  g.style.display='flex';
}
function hideFont(){const g=document.getElementById('fontctl');if(g)g.style.display='none';}

/* ===== home ===== */
function renderHome(){
  setHeader('الكتاب المقدس','');hideFont();
  const m=$('#view'); m.innerHTML='';
  const hero=el('div','hero');
  hero.innerHTML=`<h2>دراسة الكتاب المقدس</h2><p>كل أصحاح: النص، الشرح، معاني الكلمات، الخلفية التاريخية، وربط الأحداث.</p>`;
  m.appendChild(hero);

  const seg=el('div','seg');
  seg.innerHTML=`<button class="${state.ot==='ot'?'on':''}" data-t="ot">العهد القديم</button><button class="${state.ot==='nt'?'on':''}" data-t="nt">العهد الجديد</button>`;
  seg.querySelectorAll('button').forEach(x=>x.onclick=()=>{state.ot=x.dataset.t;renderHome();});
  m.appendChild(seg);

  const g=el('div','grid');
  const range=state.ot==='ot'?[0,38]:[39,65];
  for(let i=range[0];i<=range[1];i++){
    const b=BOOKS[i];
    const done=!!STUDY_BOOKS[i];
    const btn=el('button','book'+(done?' done':''),
      `<div><div class="nm">${esc(b.n)}</div><div class="sub">${ar(b.c)} أصحاح${done?(STUDY_COVER[i]>=b.c?' · شرح كامل':' · '+ar(STUDY_COVER[i])+' أصحاح مشروحة'):''}</div></div>`);
    btn.onclick=()=>go(`#/b/${i}`);
    g.appendChild(btn);
  }
  m.appendChild(g);
  window.scrollTo(0,0);
}

/* ===== chapters ===== */
function renderChapters(b){
  setHeader(BOOKS[b].n,'',true);hideFont();
  const m=$('#view'); m.innerHTML='';
  const crumb=el('div','crumb',`<button onclick="go('#/')">كل الأسفار</button><span>›</span><span>${esc(BOOKS[b].n)}</span>`);
  m.appendChild(crumb);
  const g=el('div','chgrid');
  const has=!!STUDY_BOOKS[b];
  for(let c=1;c<=BOOKS[b].c;c++){
    const btn=el('button',has?'has':'',ar(c));
    btn.onclick=()=>go(`#/b/${b}/${c}`);
    g.appendChild(btn);
  }
  m.appendChild(g);
  window.scrollTo(0,0);
}

/* ===== chapter ===== */
async function renderChapter(b,c){
  setHeader(`${BOOKS[b].n} ${ar(c)}`,'',true);
  fontButtons();
  const m=$('#view'); m.innerHTML='<div class="loading">جارٍ التحميل…</div>';
  window.scrollTo(0,0);
  try{
    const [txt]=await Promise.all([loadText(b),loadStudyFor(b,c)]);
    if(!studyFor(b,c)&&!STUDY_BOOKS[b])await loadRest();
    const verses=txt.c[c-1];
    const st=studyFor(b,c);
    m.innerHTML='';
    m.appendChild(el('div','ch-head',`<div class="bk">${esc(BOOKS[b].n)}</div><h1>${esc(st?st.t:BOOKS[b].n+' '+ar(c))}</h1>
      <div class="meta">${ar(verses.length)} آية${st?' · اضغط على الآية تشوف شرحها':' · شرح مبسط'}</div>`));
    if(st){
      const gb=el('button','guide-start','<span class="ic">'+I.exp+'</span><span>اشرحلي معايا</span><span class="gsub">آية آية لحد آخر الأصحاح</span>');
      gb.onclick=()=>go(`#/g/${b}/${c}/1`);
      m.appendChild(gb);
    }
    m.appendChild(textCard(b,c,verses));
    const pn=el('div','row');pn.style.marginTop='4px';
    if(c>1){const a=el('button','btn-ghost','→ الأصحاح السابق');a.onclick=()=>go(`#/b/${b}/${c-1}`);pn.appendChild(a);}
    if(c<BOOKS[b].c){const a=el('button','btn-ghost','الأصحاح التالي ←');a.style.marginInlineStart='auto';a.onclick=()=>go(`#/b/${b}/${c+1}`);pn.appendChild(a);}
    m.appendChild(pn);
    if(state.scrollV){
      const t=document.querySelector(`.v[data-v="${state.scrollV}"]`);
      if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-70});
      state.scrollV=null;
    }
  }catch(e){
    m.innerHTML=`<div class="card"><b>مش قادر أحمّل الأصحاح.</b><div class="small muted" style="margin-top:6px">اتأكد من الاتصال وجرب تاني.</div></div>`;
  }
}

function textCard(b,c,verses){
  const card=el('div','card');card.id='s-text';
  card.appendChild(el('div','sec-h','<span class="ic">'+I.text+'</span><h3>النص</h3><span class="tag">اضغط على آية</span>'));
  const box=el('div','verses');
  verses.forEach((t,i)=>{
    const v=i+1,key=`${b}:${c}:${v}`;
    const d=el('div','v');
    d.dataset.v=v;
    if(store.flags[key])d.classList.add('flag');
    if(store.notes[key])d.classList.add('hasnote');
    const tint=tintOf(store.colors[key]);
    if(tint)d.style.background=tint;
    d.innerHTML=`<span class="n">${ar(v)}</span><span class="t">${esc(t)}</span>${store.flags[key]?'<span class="pin">●</span>':''}${store.notes[key]?'<span class="pin note">✎</span>':''}`;
    d.onclick=()=>go(`#/b/${b}/${c}/${v}`);
    box.appendChild(d);
  });
  card.appendChild(box);
  return card;
}

/* ===== ask: answers only from the text and the explanations in the app ===== */
const ASK_STOP=new Set(['ايه','إيه','فين','معنى','معني','الكلام','كلام','عن','على','في','من','الى','إلى','ايه؟','هو','هي','هل','ازاي','إزاي','ليه','لماذا','ماذا','مين','اللي','التي','الذي','ده','دي','دا','و','او','أو','ثم','كل','بعض','كان','كانت','يكون','قال','قالت','يقول','عن','عند','عندما','اذا','إذا','يا','اي','أي','ما','لا','لم','لن','قد','ان','أن','إن','هذا','هذه','ذلك','تلك','كيف','كم','اين','أين','بس','كده','يعني']);
const ASK_NORM=s=>String(s||'')
  .replace(/[\u064B-\u065F\u0670\u0640]/g,'')
  .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
  .replace(/[^\u0621-\u064A0-9a-zA-Z\s]/g,' ')
  .replace(/\s+/g,' ').trim().toLowerCase();
function askTerms(q){
  const n=ASK_NORM(q);
  const raw=n.split(' ').filter(Boolean);
  const t=raw.filter(w=>w.length>1&&!ASK_STOP.has(w));
  return {phrase:n,terms:t.length?t:raw};
}
let ASK_IDX=null;
async function buildAskIndex(){
  if(ASK_IDX)return ASK_IDX;
  const [st]=await Promise.all([loadStudy()]);
  const rows=[];
  // explained chapters first: verse text + the app's own words about it
  const study=st||{};
  for(const b of Object.keys(study)){
    const bb=+b;
    const txt=await loadText(bb).catch(()=>null);
    if(!txt)continue;
    for(const c of Object.keys(study[bb])){
      const cc=+c, ch=study[bb][cc], verses=txt.c[cc-1]||[];
      const secs=ch.sections||[];
      verses.forEach((t,i)=>{
        const v=i+1;
        const sec=secs.find(x=>{const n=arNum(x.r);const a=n[0],z=n[1]!=null?n[1]:n[0];return n.length&&v>=a&&v<=z;});
        const words=(ch.w||[]).filter(w=>{
          const base=String(w.w||'').split(/[\/،,(]/).map(x=>x.trim()).filter(Boolean);
          return base.some(x=>x.length>2&&String(t).includes(x));
        });
        rows.push({b:bb,c:cc,v,t,kind:'verse',exp:sec?sec.t:(ch.e||''),secH:sec?sec.h:'',
          study:ASK_NORM([sec?sec.t:'',ch.e||'',sec?sec.h:'',ch.h||'',(ch.w||[]).map(w=>w.w+' '+w.g+' '+w.m).join(' ')].join(' ')),
          words:words});
      });
      // chapter-level word entries as their own searchable rows
      (ch.w||[]).forEach(w=>{
        rows.push({b:bb,c:cc,v:null,t:'',kind:'word',w:w,exp:ch.e||'',secH:'',
          study:ASK_NORM(w.w+' '+(w.g||'')+' '+(w.m||''))});
      });
    }
  }
  // the rest of the New Testament text, verses only (no explanation attached)
  for(let bb=39;bb<=65;bb++){
    const txt=await loadText(bb).catch(()=>null);
    if(!txt||!txt.c)continue;
    for(let c=1;c<=txt.c.length;c++){
      if(study[bb]&&study[bb][c])continue;   // already indexed with its explanation
      const verses=txt.c[c-1]||[];
      verses.forEach((t,i)=>rows.push({b:bb,c,v:i+1,t,kind:'nt',exp:'',secH:'',study:''}));
    }
  }
  ASK_IDX=rows;
  return rows;
}
function askVariants(t){
  const v=[t];
  if(t.startsWith('ال')&&t.length>4)v.push(t.slice(2));
  const base=v[v.length-1];
  if(base.length>=5)v.push(base.slice(0,4));
  if(base.length>=6)v.push(base.slice(0,5));
  return v;
}
function askScore(row,q){
  const {phrase,terms}=q;
  const vt=ASK_NORM(row.t);
  let s=0;
  if(vt&&phrase.length>6&&vt.includes(phrase))s+=60;
  for(const term of terms){
    let bv=0,bs=0;
    for(const v of askVariants(term)){
      if(vt&&vt.includes(v))bv=Math.max(bv,v===term?14:9);
      if(row.study&&row.study.includes(v))bs=Math.max(bs,v===term?9:6);
    }
    s+=bv+bs;
  }
  if(terms.length>1){
    const inV=terms.filter(t=>vt.includes(t)).length;
    if(inV===terms.length)s+=25;
  }
  if(row.kind==='verse')s+=6;
  if(row.kind==='word')s+=2;
  return s;
}
function askExplain(row){
  if(row.kind==='word'){
    return {word:row.w};
  }
  return {exp:row.exp,secH:row.secH,words:row.words||[]};
}
function renderAskAnswer(m,q){
  const ans=el('div');ans.id='askout';
  const {terms}=q;
  const scored=ASK_IDX.map(r=>({r,s:askScore(r,q)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s);
  const best=scored.slice(0,6);
  const present=terms.filter(t=>ASK_IDX.some(r=>{
    const vt=ASK_NORM(r.t);
    return askVariants(t).some(v=>vt.includes(v)||(r.study&&r.study.includes(v)));
  }));
  if(!best.length||best[0].s<8||!present.length){
    ans.appendChild(el('div','card ask-none',`<b>مش لاقي حاجة في الكتاب عن «${esc(q.raw)}».</b>
      <div class="small muted" style="margin-top:8px">الشرح اللي في التطبيق لسه مش مغطي كل حاجة، وأنا ما بجيبش كلام من بره الكتاب والشرح اللي موجود. جرّب كلمة تانية، زي «الكرمة» أو «المحبة» أو «السلام».</div>`));
    return ans;
  }
  const top=best[0].r;
  const head=el('div','card');
  head.appendChild(el('div','sec-h','<span class="ic">'+I.exp+'</span><h3>أقرب حاجة لقيتها</h3>'));
  if(top.kind==='word'){
    head.appendChild(el('div','ask-ref',`<button class="lnk" data-b="${top.b}" data-c="${top.c}">${esc(BOOKS[top.b].n)} ${ar(top.c)}</button> · كلمة «${esc(top.w.w)}»`));
    const wb=el('div','ask-word');
    wb.innerHTML=`<div class="ww">${esc(top.w.w)}</div><div class="wg">${esc(top.w.g||'')}</div><div class="wm">${esc(top.w.m||'')}</div>`;
    head.appendChild(wb);
  }else{
    head.appendChild(el('div','ask-ref',`<button class="lnk" data-b="${top.b}" data-c="${top.c}" data-v="${top.v}">${esc(BOOKS[top.b].n)} ${ar(top.c)}: ${ar(top.v)}</button>`));
    head.appendChild(el('div','ask-verse',esc(top.t)));
    if(top.secH)head.appendChild(el('div','small muted','الشرح: '+esc(top.secH)));
  }
  ans.appendChild(head);
  if(top.kind!=='word'&&top.exp){
    const ec=el('div','card');
    ec.appendChild(el('div','sec-h','<span class="ic">'+I.exp+'</span><h3>الشرح</h3>'));
    const bd=el('div','expbody');
    bd.innerHTML=top.exp.split('\n\n').map(x=>`<p>${esc(x)}</p>`).join('');
    ec.appendChild(bd);ans.appendChild(ec);
  }
  if(top.kind==='verse'&&top.words&&top.words.length){
    ans.appendChild(wordsCard(top.words));
  }
  if(present.length<terms.length){
    const miss=terms.filter(t=>present.indexOf(t)<0);
    ans.appendChild(el('div','card small muted','ملاحظة: مفيش حاجة في الكتاب ولا في الشرح عن «'+miss.join('»، «')+'»، فالجواب فوق مبني على باقي كلامك بس.'));
  }
  const used=best.slice(0,4);
  const uc=el('div','card');
  uc.appendChild(el('div','sec-h','<span class="ic">'+I.link+'</span><h3>الآيات اللي استخدمتها</h3>'));
  const ul=el('div','ask-used');
  used.forEach(({r})=>{
    const b=el('button','ask-u');
    if(r.kind==='word'){b.innerHTML=`<b>${esc(BOOKS[r.b].n)} ${ar(r.c)}</b> — كلمة «${esc(r.w.w)}»`;b.onclick=()=>go(`#/b/${r.b}/${r.c}/1`);}
    else{b.innerHTML=`<b>${esc(BOOKS[r.b].n)} ${ar(r.c)}: ${ar(r.v)}</b> <span class="mut">${esc(String(r.t).slice(0,70))}…</span>`;b.onclick=()=>go(`#/b/${r.b}/${r.c}/${r.v}`);}
    ul.appendChild(b);
  });
  uc.appendChild(ul);
  if(top.kind==='nt')uc.appendChild(el('div','small muted','الأصحاح ده لسه ما اتشرحش بالتفصيل، فدي الآية من النص بس.'));
  ans.appendChild(uc);
  ans.querySelectorAll('.lnk').forEach(x=>x.onclick=()=>{
    const b=+x.dataset.b,c=+x.dataset.c,v=x.dataset.v?+x.dataset.v:1;
    go(`#/b/${b}/${c}/${v}`);
  });
  return ans;
}
async function renderAsk(){
  setHeader('اسأل','');hideFont();
  const m=$('#view');
  const qs=(new URLSearchParams(location.hash.split('?')[1]||'')).get('q')||'';
  m.innerHTML='';
  const box=el('div','card ask-box');
  box.innerHTML=`<div class="sec-h"><span class="ic">${I.exp}</span><h3>اسأل عن حاجة في الأصحاحات المشروحة</h3></div>
    <div class="small muted" style="margin:-2px 0 10px">بجاوب من نص الكتاب والشرح اللي جوه التطبيق بس. لو ملقيتش، بقولك ملقيتش.</div>
    <div class="ask-form"><input id="askin" type="search" placeholder="مثال: إيه معنى أنا الكرمة الحقيقية؟" value="${esc(qs)}"><button id="askgo">اسأل</button></div>
    <div class="ask-sug">${['الكرمة الحقيقية','الغفران','المحبة','السلام اللي بيعطيه','الثبات'].map(x=>`<button class="chip" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
  m.appendChild(box);
  const out=el('div');out.id='askout';m.appendChild(out);
  const input=box.querySelector('#askin');
  const run=async()=>{
    const raw=input.value.trim();
    if(!raw)return;
    out.innerHTML='<div class="card loading">بفتّش…</div>';
    try{
      await buildAskIndex();
      const q=askTerms(raw);q.raw=raw;
      out.innerHTML='';
      out.appendChild(renderAskAnswer(m,q));
    }catch(e){
      out.innerHTML='<div class="card"><b>مش قادر أفتّش دلوقتي.</b></div>';
    }
    window.scrollTo(0,0);
  };
  box.querySelector('#askgo').onclick=run;
  input.onkeydown=e=>{if(e.key==='Enter')run();};
  box.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{input.value=c.dataset.q;run();});
  if(qs)run();
}

/* ===== guided walkthrough (اشرحلي) ===== */
/* ---------- narration audio (pre-generated clips: audio/<book>/<chapter>/<verse>.mp3) ---------- */
const AUD={on:false,el:null,b:0,c:0,v:0,missing:false,tok:0};
function audEl(){
  if(!AUD.el){
    const a=document.createElement('audio');
    a.id='narration'; a.preload='auto'; a.style.display='none';
    document.body.appendChild(a); AUD.el=a;
  }
  return AUD.el;
}
function audUrl(b,c,v){ return `audio/${b}/${c}/${v}.mp3`; }
function stopAud(){
  AUD.tok++;
  AUD.on=false;
  const a=AUD.el;
  if(a){ try{a.pause();}catch(e){} try{a.removeAttribute('src');a.load();}catch(e){} }
  if(typeof karStop==='function')karStop();
  document.querySelectorAll('.reading').forEach(n=>n.classList.remove('reading'));
  const btn=document.querySelector('.gspeak'); if(btn) btn.textContent='▶ استمع';
}
/* ---------- word-level highlight driven by the clip's timings ---------- */
const KAR={on:false,raf:0,words:[],spans:[],idx:-1};
function karStop(){
  KAR.on=false;
  if(KAR.raf)cancelAnimationFrame(KAR.raf);
  KAR.raf=0;KAR.idx=-1;KAR.words=[];KAR.spans=[];
  document.querySelectorAll('.kw.on').forEach(n=>n.classList.remove('on'));
}
function karWrap(container,fromIdx){
  if(!container)return [];
  const walk=document.createTreeWalker(container,NodeFilter.SHOW_TEXT,null);
  const nodes=[];let n;while(n=walk.nextNode()){if(n.nodeValue.trim())nodes.push(n);}
  const spans=[];
  nodes.forEach(node=>{
    const parts=node.nodeValue.split(/(\s+)/);
    const frag=document.createDocumentFragment();
    parts.forEach(part=>{
      if(!part)return;
      if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part));return;}
      const sp=document.createElement('span');sp.className='kw';sp.textContent=part;
      sp.dataset.i=String(fromIdx+spans.length);spans.push(sp);frag.appendChild(sp);
    });
    node.parentNode.replaceChild(frag,node);
  });
  return spans;
}
function karStart(words,verseEl,expEl,audio){
  karStop();
  KAR.on=true;KAR.words=words;
  const vWords=words.filter(w=>w.part==='v');
  KAR.spans=[...karWrap(verseEl,0),...karWrap(expEl,vWords.length)];
  const tick=()=>{
    if(!KAR.on)return;
    const t=audio.currentTime;
    let idx=-1;
    for(let i=0;i<words.length;i++){ if(t>=words[i].s) idx=i; else break; }
    if(idx!==KAR.idx){
      if(KAR.idx>=0&&KAR.spans[KAR.idx])KAR.spans[KAR.idx].classList.remove('on');
      if(idx>=0&&KAR.spans[idx])KAR.spans[idx].classList.add('on');
      KAR.idx=idx;
    }
    KAR.raf=requestAnimationFrame(tick);
  };
  KAR.raf=requestAnimationFrame(tick);
}
async function karLoad(b,c,v){
  try{
    const r=await fetch(`audio/${b}/${c}/t/${v}.json`,{cache:'no-store'});
    if(!r.ok)return null;
    const d=await r.json();
    const vw=d.words.slice(0,d.nv).map(w=>({...w,part:'v'}));
    const ew=d.words.slice(d.nv).map(w=>({...w,part:'e'}));
    return vw.concat(ew);
  }catch(e){return null;}
}

function playVerse(b,c,v,verseEl,expEl){
  const a=audEl();
  const tok=++AUD.tok;
  try{a.pause();}catch(e){}
  karStop();
  a.src=audUrl(b,c,v); a.currentTime=0;
  AUD.on=true; AUD.b=b; AUD.c=c; AUD.v=v;
  document.querySelectorAll('.reading').forEach(n=>n.classList.remove('reading'));
  if(verseEl) verseEl.classList.add('reading');
  a.onended=()=>{ if(tok!==AUD.tok)return; karStop();
    if(verseEl) verseEl.classList.remove('reading');
    if(expEl) expEl.classList.add('reading');
  };
  a.onerror=()=>{ if(tok!==AUD.tok)return; AUD.missing=true; AUD.on=false;
    const btn=document.querySelector('.gspeak'); if(btn) btn.textContent='▶ استمع';
    const n=document.querySelector('#view .gaudio-note'); if(n) n.textContent='الصوت بتاع الأصحاح ده لسه ما اتعملش.';
  };
  karLoad(b,c,v).then(words=>{
    if(tok!==AUD.tok)return;
    if(words) karStart(words,verseEl,expEl,a);
  });
  const pr=a.play();
  if(pr&&pr.catch)pr.catch(()=>{ if(tok!==AUD.tok)return; AUD.missing=true; AUD.on=false;
    const btn=document.querySelector('.gspeak'); if(btn) btn.textContent='▶ استمع'; });
  return a;
}

async function renderGuide(b,c,v){
  setHeader(`${BOOKS[b].n} ${ar(c)}`,'',true);
  fontButtons();
  const m=$('#view'); m.innerHTML='<div class="loading">جارٍ التحميل…</div>';
  window.scrollTo(0,0);
  try{
    const [txt]=await Promise.all([loadText(b),loadStudyFor(b,c)]);
    if(!studyFor(b,c)&&!STUDY_BOOKS[b])await loadRest();
    const verses=txt.c[c-1];
    const st=studyFor(b,c);
    const n=verses.length;
    const vv=Math.max(1,Math.min(n,v||1));
    const sec=sectionFor(st,vv);
    const exp=sec?sec.t:(st&&st.e?st.e:'');
    m.innerHTML='';
    const bar=el('div','guidebar');
    bar.innerHTML=`<div class="gline"><span class="gt">الآية ${ar(vv)} من ${ar(n)}</span><span class="gs">${esc(st?st.t:'')}</span><button class="gspeak">${AUD.on?'⏸ وقف':'▶ استمع'}</button></div>
      <div class="gprog"><i style="width:${Math.round(vv/n*100)}%"></i></div>`;
    m.appendChild(bar);
    const vc=el('div','card gcard');
    vc.innerHTML=`<div class="gv"><span class="n">${ar(vv)}</span><span class="t">${esc(verses[vv-1])}</span></div>`;
    m.appendChild(vc);
    if(exp){
      const ec=el('div','card');
      ec.appendChild(el('div','sec-h','<span class="ic">'+I.exp+'</span><h3>الشرح</h3>'+(sec?`<span class="tag">${esc(sec.h)}</span>`:'')));
      const bd=el('div','expbody');
      bd.innerHTML=exp.split('\n\n').map(x=>`<p>${esc(x)}</p>`).join('');
      ec.appendChild(bd);m.appendChild(ec);
    }else{
      m.appendChild(el('div','card small muted','الأصحاح ده لسه ما اتشرحش بالتفصيل.'));
    }
    const tr=el('div','row');tr.style.marginTop='2px';
    const open=el('button','btn-ghost','ملاحظة أو لون للآية');
    open.onclick=()=>go(`#/b/${b}/${c}/${vv}`);
    tr.appendChild(open);m.appendChild(tr);
    const nav=el('div','row gnav');
    const stop=el('button','btn-ghost','إيقاف');
    stop.onclick=()=>go(`#/b/${b}/${c}`);
    nav.appendChild(stop);
    if(vv>1){
      const a=el('button','btn-ghost','→ اللي قبلها');
      a.onclick=()=>go(`#/g/${b}/${c}/${vv-1}`,true);
      nav.appendChild(a);
    }
    const last=vv>=n;
    const nx=el('button','btn-main',last?'خلصنا ✓':'اللي بعدها ←');
    nx.onclick=()=>last?go(`#/b/${b}/${c}`):go(`#/g/${b}/${c}/${vv+1}`,true);
    nx.style.marginInlineStart='auto';
    nav.appendChild(nx);
    m.appendChild(nav);
    const spacer=el('div','gnav-space');m.appendChild(spacer);
    const playBtn=bar.querySelector('.gspeak');
    const expEl=(document.querySelectorAll('#view .card')[1]||{}).querySelector?document.querySelectorAll('#view .card')[1].querySelector('.expbody'):null;
    const verseEl=vc.querySelector('.gv .t');
    playBtn.onclick=()=>{
      if(AUD.on&&AUD.el){ AUD.el.pause(); AUD.on=false; playBtn.textContent='▶ استمع'; return; }
      if(AUD.el&&AUD.el.paused&&!AUD.missing&&AUD.el.currentTime>0&&!AUD.el.ended&&AUD.b===b&&AUD.c===c&&AUD.v===vv){
        AUD.on=true; playBtn.textContent='⏸ وقف'; AUD.el.play().catch(()=>{}); return;
      }
      AUD.missing=false; playBtn.textContent='⏸ وقف';
      playVerse(b,c,vv,verseEl,expEl);
    };
    if(AUD.on) playVerse(b,c,vv,verseEl,expEl);
    if(!AUD.on&&!AUD.missing){} 
    m.appendChild(el('div','small muted gaudio-note',AUD.missing?'الصوت بتاع الأصحاح ده لسه ما اتعملش.':''));
    let sx=null,sy=null;
    m.addEventListener('touchstart',e=>{
      if(e.touches.length!==1)return;
      sx=e.touches[0].clientX;sy=e.touches[0].clientY;
    },{passive:true});
    m.addEventListener('touchend',e=>{
      if(sx==null)return;
      const dx=e.changedTouches[0].clientX-sx, dy=e.changedTouches[0].clientY-sy;
      sx=null;
      if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)+20)return;
      if(dx>0&&vv<n)go(`#/g/${b}/${c}/${vv+1}`,true);
      else if(dx<0&&vv>1)go(`#/g/${b}/${c}/${vv-1}`,true);
    });
  }catch(e){
    m.innerHTML=`<div class="card"><b>مش قادر أفتح الشرح.</b></div>`;
  }
}

/* ===== verse view ===== */
const arNum=s=>{const m=String(s||'').replace(/[٠-٩]/g,d=>AR.indexOf(d)).match(/\d+/g);return m?m.map(Number):[];};
function sectionFor(st,v){
  if(!st||!st.sections)return null;
  for(const sec of st.sections){
    const n=arNum(sec.r);
    if(!n.length)continue;
    const a=n[0],b=n[1]!=null?n[1]:n[0];
    if(v>=a&&v<=b)return sec;
  }
  return null;
}
function wordsForVerse(st,t){
  if(!st||!st.w)return [];
  const txt=String(t||'');
  return st.w.filter(w=>{
    const base=String(w.w||'').split(/[\/،,(]/).map(x=>x.trim()).filter(Boolean);
    return base.some(x=>x.length>2&&txt.includes(x));
  });
}
function linksForVerse(st,v,b,c){
  if(!st||!st.l)return [];
  const hit=st.l.filter(l=>{
    const r=(l.r||[])[0]; if(!r)return false;
    const v1=r[2],v2=r[3]!=null?r[3]:r[2];
    return r[0]===b&&r[1]===c&&v>=v1&&v<=v2;
  });
  return hit.length?hit:st.l;
}

function pager(pages){
  const wrap=el('div','vpager');
  const bar=el('div','vpbar');
  bar.innerHTML=`<button class="vpnav" data-d="-1" aria-label="السابق">›</button>
    <div class="vpinfo"><div class="vptitle"></div><div class="vpcount"></div></div>
    <button class="vpnav" data-d="1" aria-label="التالي">‹</button>`;
  wrap.appendChild(bar);
  const win=el('div','vpwin');
  const track=el('div','vptrack');
  const els=pages.map(p=>{const d=el('div','vpage');d.appendChild(p.build());track.appendChild(d);return d;});
  win.appendChild(track);
  wrap.appendChild(win);
  const dots=el('div','vpdots');
  pages.forEach((p,i)=>{const b=el('button','vpdot'+(i===0?' on':''));b.onclick=()=>apply(i,true);dots.appendChild(b);});
  wrap.appendChild(dots);

  const titleEl=bar.querySelector('.vptitle'),countEl=bar.querySelector('.vpcount');
  let idx=0;
  function fit(){
    const h=els[idx]?els[idx].offsetHeight:0;
    if(h)win.style.height=h+'px';
  }
  function apply(i,animate){
    idx=Math.max(0,Math.min(pages.length-1,i));
    track.style.transition=animate?'transform .26s cubic-bezier(.22,.61,.36,1)':'none';
    track.style.transform=`translateX(${idx*100}%)`;
    titleEl.textContent=pages[idx].title;
    countEl.textContent=`${ar(idx+1)} من ${ar(pages.length)}`;
    dots.querySelectorAll('.vpdot').forEach((d,j)=>d.classList.toggle('on',j===idx));
    fit();
  }
  wrap._fit=fit;
  bar.querySelectorAll('.vpnav').forEach(bt=>bt.onclick=()=>apply(idx+(+bt.dataset.d),true));

  let x0=null,y0=null,dragging=false;
  win.addEventListener('touchstart',e=>{
    if(e.touches.length!==1)return;
    x0=e.touches[0].clientX;y0=e.touches[0].clientY;dragging=false;
    track.style.transition='none';
  },{passive:true});
  win.addEventListener('touchmove',e=>{
    if(x0==null)return;
    const dx=e.touches[0].clientX-x0, dy=e.touches[0].clientY-y0;
    if(!dragging){
      if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)+6)dragging=true;
      else if(Math.abs(dy)>14){x0=null;return;}
    }
    if(dragging){
      if(e.cancelable)e.preventDefault();
      let d=dx;
      if((idx===0&&d<0)||(idx===pages.length-1&&d>0))d*=.35;
      track.style.transform=`translateX(calc(${idx*100}% + ${d}px))`;
    }
  },{passive:false});
  win.addEventListener('touchend',e=>{
    if(x0==null)return;
    const dx=(e.changedTouches[0].clientX-x0);
    x0=null;
    if(!dragging)return;
    dragging=false;
    if(Math.abs(dx)>48)apply(idx+(dx>0?1:-1),true);
    else apply(idx,true);
  },{passive:true});
  win.addEventListener('touchcancel',()=>{x0=null;dragging=false;apply(idx,true);},{passive:true});

  apply(0,false);
  return wrap;
}

function goBack(){
  const p=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
  if(p[0]==='g')return go(`#/b/${p[1]}/${p[2]}`,true);
  if(p[0]==='b'&&p[3]!=null)return go(`#/b/${p[1]}/${p[2]}`,true);
  if(p[0]==='b'&&p[2]!=null)return go(`#/b/${p[1]}`,true);
  if(p[0]==='b')return go('#/',true);
  if(history.length>1)history.back();
}

async function renderVerse(b,c,v){
  setHeader(`${BOOKS[b].n} ${ar(c)}:${ar(v)}`,'',true);
  fontButtons();
  const m=$('#view'); m.innerHTML='<div class="loading">جارٍ التحميل…</div>';
  window.scrollTo(0,0);
  try{
    const [txt]=await Promise.all([loadText(b),loadStudyFor(b,c)]);
    if(!studyFor(b,c)&&!STUDY_BOOKS[b])await loadRest();
    const verses=txt.c[c-1], t=verses[v-1];
    if(!t){m.innerHTML='<div class="card">الآية مش موجودة.</div>';return;}
    const st=studyFor(b,c), rs=restFor(b,c), key=`${b}:${c}:${v}`;
    m.innerHTML='';
    m.appendChild(el('div','ch-head',`<div class="bk">${esc(BOOKS[b].n)} ${ar(c)}</div><h1>الآية ${ar(v)}</h1>${st?`<div class="meta">${esc(st.t)}</div>`:''}`));

    // verse + actions
    const card=el('div','card vcard');
    const vt=el('div','vtext');
    vt.innerHTML=`<span class="n">${ar(v)}</span><span class="t">${esc(t)}</span>`;
    const tint=tintOf(store.colors[key]);
    if(tint)vt.style.background=tint;
    card.appendChild(vt);

    const acts=el('div','vacts');
    const mk=(id,label,icon)=>{const bt=el('button','vact',`<span class="ic">${icon}</span>${label}`);bt.dataset.a=id;acts.appendChild(bt);return bt;};
    const bFlag=mk('flag',store.flags[key]?'مش فاهمها ✓':'علّم إنها مش فاهمها',I.flag);
    const bNote=mk('note',store.notes[key]?'تعديل ملاحظتي':'أضف لملاحظاتي',I.pencil);
    const bCopy=mk('copy','نسخ الآية',I.copy);
    card.appendChild(acts);

    const sw=el('div','swatches');
    sw.innerHTML=`<span class="swlab">لوّن الآية:</span>`;
    COLORS.forEach(col=>{
      const bt=el('button','sw'+(store.colors[key]===col.id?' on':''));
      bt.style.background=col.tint;bt.title=col.name;
      bt.onclick=()=>{
        if(store.colors[key]===col.id)delete store.colors[key];else store.colors[key]=col.id;
        store.save();renderVerse(b,c,v);
      };
      sw.appendChild(bt);
    });
    const none=el('button','sw none'+(store.colors[key]?'':' on'),'✕');
    none.title='بدون لون';
    none.onclick=()=>{delete store.colors[key];store.save();renderVerse(b,c,v);};
    sw.appendChild(none);
    card.appendChild(sw);

    if(store.notes[key]){
      const sv=el('div','vnotes');
      sv.style.margin='12px 0 0';
      sv.innerHTML=`<div style="font-size:.72em;color:var(--gold);font-weight:700;margin-bottom:2px">ملاحظتي</div>${esc(store.notes[key])}`;
      card.appendChild(sv);
    }
    const nb=el('div','notebox');nb.style.display='none';
    nb.innerHTML=`<textarea id="vnote" placeholder="اكتب ملاحظتك على الآية…"></textarea><div class="row" style="margin-top:8px"><button class="btn" id="vsave">حفظ الملاحظة</button></div>`;
    card.appendChild(nb);
    m.appendChild(card);

    bFlag.onclick=()=>{
      if(store.flags[key])delete store.flags[key];else store.flags[key]=1;
      store.save();toast(store.flags[key]?'اتعلمت: مش فاهمها':'اتشالت العلامة');renderVerse(b,c,v);
    };
    bNote.onclick=()=>{
      nb.style.display='block';
      const ta=$('#vnote');ta.value=store.notes[key]||'';ta.focus();
      $('#vsave').onclick=()=>{
        const val=ta.value.trim();
        if(val)store.notes[key]=val;else delete store.notes[key];
        store.save();toast(val?'اتحفظت الملاحظة':'اتمسحت الملاحظة');renderVerse(b,c,v);
      };
    };
    bCopy.onclick=()=>{
      const text=`${refLabel(b,c,v)} — ${t}`;
      navigator.clipboard&&navigator.clipboard.writeText(text).then(()=>toast('اتنسخت')).catch(()=>toast('مش قادر أنسخ'));
    };

    // ===== swipeable sections (RTL pager) =====
    const pages=[];
    const sec=sectionFor(st,v);
    const expText=sec?sec.t:(st&&st.e?st.e:(rs&&rs.e?rs.e:''));
    if(expText)pages.push({title:'الشرح',icon:I.exp,build:()=>{
      const c2=el('div','card');
      c2.appendChild(el('div','sec-h','<span class="ic">'+I.exp+'</span><h3>الشرح</h3>'+(sec?`<span class="tag">${esc(sec.h)}</span>`:'')));
      const bd=el('div','expbody');
      bd.innerHTML=expText.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('');
      c2.appendChild(bd);return c2;
    }});

    const ws=wordsForVerse(st,t);
    const wl=ws.length?ws:((st&&st.w&&st.w.length)?st.w:null);
    if(wl){
      pages.push({title:'معاني الكلمات',icon:I.words,build:()=>{
        const card=wordsCard(wl);
        if(!ws.length){
          const hint=el('div','small muted','مفيش كلمة من دول واردة في الآية دي بالحرف، فدي كلمات الأصحاح كلها.');
          hint.style.margin='-4px 0 10px';
          card.insertBefore(hint,card.children[1]||null);
        }
        return card;
      }});
    }

    const hist=st&&st.h?st.h:(rs&&rs.h?rs.h:'');
    if(hist)pages.push({title:'الخلفية التاريخية',icon:I.hist,build:()=>histCard(hist)});

    const ls=linksForVerse(st,v,b,c);
    if(ls.length)pages.push({title:'ربط الأحداث',icon:I.link,build:()=>linksCard(ls)});
    else if(rs&&rs.r&&rs.r.length)pages.push({title:'ربط الأحداث',icon:I.link,build:()=>linksCard(rs.r.map(x=>({k:'ربط',r:[[x.b,x.c+1,x.v1,x.v2||x.v1]],n:''})))});

    if(st&&st.v&&st.v.length)pages.push({title:'وسائل الإيضاح',icon:I.vis,build:()=>visCard(st.v)});

    const pg=pager(pages);m.appendChild(pg);if(pg._fit)pg._fit();

    // verse nav
    const pn=el('div','row');pn.style.marginTop='6px';
    if(v>1){const a=el('button','btn-ghost','→ الآية السابقة');a.onclick=()=>go(`#/b/${b}/${c}/${v-1}`);pn.appendChild(a);}
    if(v<verses.length){const a=el('button','btn-ghost','الآية التالية ←');a.style.marginInlineStart='auto';a.onclick=()=>go(`#/b/${b}/${c}/${v+1}`);pn.appendChild(a);}
    m.appendChild(pn);
  }catch(e){
    m.innerHTML=`<div class="card"><b>مش قادر أحمّل الآية.</b></div>`;
  }
}

function expCard(st){
  const card=el('div','card');card.id='s-exp';
  card.appendChild(el('div','sec-h','<span class="ic">'+I.exp+'</span><h3>الشرح</h3>'));
  const body=el('div');
  if(st.sections&&st.sections.length){
    st.sections.forEach(s=>{
      const blk=el('div');blk.style.marginBottom='14px';
      blk.innerHTML=`<div class="row" style="gap:8px;align-items:baseline;margin-bottom:4px"><span class="small" style="color:var(--gold);font-weight:700">${esc(s.r)}</span><h4 style="font-size:1em">${esc(s.h)}</h4></div>`+
        s.t.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('');
      body.appendChild(blk);
    });
  }else{
    body.innerHTML=(st.e||'').split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('');
  }
  card.appendChild(body);
  return card;
}
function wordsCard(ws){
  const card=el('div','card');card.id='s-words';
  card.appendChild(el('div','sec-h','<span class="ic">'+I.words+'</span><h3>معاني الكلمات</h3>'));
  const list=el('div','wlist');
  ws.forEach(w=>{
    list.appendChild(el('div','witem',
      `<div><span class="wt">${esc(w.w)}</span>${w.g?`<span class="wg">${esc(w.g)}</span>`:''}</div><div class="wm">${esc(w.m)}</div>`));
  });
  card.appendChild(list);
  return card;
}
function histCard(h){
  const card=el('div','card');card.id='s-hist';
  card.appendChild(el('div','sec-h','<span class="ic">'+I.hist+'</span><h3>الخلفية التاريخية</h3>'));
  const d=el('div');d.innerHTML=h.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('');
  card.appendChild(d);
  return card;
}
function linksCard(ls){
  const card=el('div','card');card.id='s-links';
  card.appendChild(el('div','sec-h','<span class="ic">'+I.link+'</span><h3>ربط الأحداث</h3>'));
  ls.forEach(l=>{
    const btn=el('button','lk');
    const kind=(l.k||'ربط').replace('عهد قديم','عهد').replace('إنجيل آخر','إنجيل').replace('ربط داخلي','ربط').replace('ربط مباشر','ربط');
    const refs=(l.r||[]).map(r=>refHTML(r[0],r[1],r[2],r[3])).join(' + ');
    btn.innerHTML=`<span class="kind ${kind}">${esc(l.k||'ربط')}</span>
      <span><span class="ref">${refs}</span>${l.n?`<div class="nt">${esc(l.n)}</div>`:''}</span><span class="arrow">‹</span>`;
    const first=(l.r||[])[0];
    if(first)btn.onclick=()=>{state.scrollV=first[2];go(`#/b/${first[0]}/${first[1]}`);};
    card.appendChild(btn);
  });
  return card;
}
function visCard(vs){
  const card=el('div','card');card.id='s-vis';
  card.appendChild(el('div','sec-h','<span class="ic">'+I.vis+'</span><h3>وسائل الإيضاح</h3>'));
  vs.forEach(v=>{
    const fig=el('figure','vis');
    fig.innerHTML=`<div class="vtitle">${v.k==='map'?'خريطة':v.k==='tl'?'خط زمني':v.k==='dg'?'رسم توضيحي':'صورة'}</div>`+
      (window.VIS&&window.VIS[v.id]?window.VIS[v.id](v.hl||[]):'')+
      (v.cap?`<figcaption>${esc(v.cap)}</figcaption>`:'');
    card.appendChild(fig);
  });
  return card;
}

/* ===== verse sheet ===== */
let sheetCtx=null;
function openSheet(b,c,v,t){
  sheetCtx={b,c,v,t};
  const key=`${b}:${c}:${v}`;
  const hasNote=!!store.notes[key], hasFlag=!!store.flags[key];
  $('#sheetHead').innerHTML=`<b>${refHTML(b,c,v)}</b><br>${esc(t)}`;
  const acts=$('#sheetActs');
  acts.innerHTML=`
    <button class="act" data-a="copy"><span class="ic">${I.copy}</span>نسخ الآية</button>
    <button class="act" data-a="note"><span class="ic">${I.pencil}</span>${hasNote?'تعديل الملاحظة':'إضافة ملاحظة'}</button>
    <button class="act" data-a="flag"><span class="ic">${I.flag}</span>${hasFlag?'إزالة تعليم «مش فاهمها»':'علّم إنها مش مفهومة'}</button>
    ${hasNote?`<button class="act" data-a="del"><span class="ic">${I.trash}</span>حذف الملاحظة</button>`:''}`;
  acts.querySelectorAll('button').forEach(bt=>bt.onclick=()=>sheetAction(bt.dataset.a));
  $('#sheetNote').style.display='none';
  $('#sheetNoteBox').value=hasNote?store.notes[key]:'';
  $('#sheetBg').classList.add('on');
}
function closeSheet(){$('#sheetBg').classList.remove('on');sheetCtx=null;}
function sheetAction(a){
  if(!sheetCtx)return;
  const {b,c,v,t}=sheetCtx, key=`${b}:${c}:${v}`;
  if(a==='copy'){
    const text=`${refLabel(b,c,v)} — ${t}`;
    navigator.clipboard&&navigator.clipboard.writeText(text).then(()=>toast('اتنسخت')).catch(()=>toast('مش قادر أنسخ'));
    closeSheet();return;
  }
  if(a==='flag'){
    if(store.flags[key])delete store.flags[key];else store.flags[key]=1;
    store.save();closeSheet();renderChapter(b,c);toast(store.flags[key]?'اتعلمت: مش فاهمها':'اتشالت العلامة');return;
  }
  if(a==='del'){
    delete store.notes[key];store.save();closeSheet();renderChapter(b,c);toast('اتمسحت الملاحظة');return;
  }
  if(a==='note'){$('#sheetNote').style.display='block';$('#sheetNoteBox').focus();return;}
}
function saveNote(){
  if(!sheetCtx)return;
  const {b,c,v}=sheetCtx, key=`${b}:${c}:${v}`, val=$('#sheetNoteBox').value.trim();
  if(val)store.notes[key]=val;else delete store.notes[key];
  store.save();closeSheet();renderChapter(b,c);toast(val?'اتحفظت الملاحظة':'اتمسحت الملاحظة');
}
function toast(msg){
  const t=$('#toast');t.textContent=msg;t.classList.add('on');
  clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1600);
}

/* ===== notes tab ===== */
function renderNotes(){
  setHeader('ملاحظاتي','');hideFont();
  const m=$('#view');m.innerHTML='';
  const keys=Object.keys(store.notes).concat(Object.keys(store.flags).filter(k=>!store.notes[k]));
  if(!keys.length){
    m.innerHTML='<div class="empty"><span class="em">'+I.note+'</span>لسه مفيش ملاحظات ولا آيات معلّمة.<br>اضغط على أي آية وأنت بتقرأ.</div>';
    return;
  }
  const groups={};
  keys.forEach(k=>{const [b,c]=k.split(':').map(Number);const g=`${b}:${c}`;(groups[g]=groups[g]||[]).push(k);});
  const order=Object.keys(groups).sort((x,y)=>{const [b1,c1]=x.split(':').map(Number),[b2,c2]=y.split(':').map(Number);return b1-b2||c1-c2;});
  order.forEach(g=>{
    const [b,c]=g.split(':').map(Number);
    m.appendChild(el('div','sec-h',`<span class="ic">${ar(c)}</span><h3 style="font-size:.95em">${esc(BOOKS[b].n)} ${ar(c)}</h3>`));
    groups[g].forEach(k=>{
      const v=+k.split(':')[2];
      const btn=el('button','note-item');
      const note=store.notes[k];
      btn.innerHTML=`<div class="nh">${refHTML(b,c,v)}${store.flags[k]?' · مش فاهمها':''}</div>`+
        (note?`<div class="nb">${esc(note)}</div>`:'<div class="nb muted small">(آية معلّمة بدون ملاحظة)</div>');
      btn.onclick=()=>go(`#/b/${b}/${c}/${v}`);
      m.appendChild(btn);
    });
  });
  window.scrollTo(0,0);
}

/* ===== edge swipe back ===== */
(function(){
  let x0=null,y0=null;
  document.addEventListener('touchstart',e=>{const t=e.touches[0];if(t.clientX>window.innerWidth-32){x0=t.clientX;y0=t.clientY;}},{passive:true});
  document.addEventListener('touchend',e=>{
    if(x0==null)return;
    const t=e.changedTouches[0],dx=t.clientX-x0,dy=Math.abs(t.clientY-y0);
    if(dx<-60&&dy<50&&location.hash&&location.hash!=='#/')goBack();
    x0=null;
  },{passive:true});
})();

/* ===== boot ===== */
applyFont();
window.addEventListener('popstate',route);
document.querySelectorAll('nav.tabs button').forEach(b=>b.onclick=()=>go(b.dataset.tab==='notes'?'#/notes':'#/'));
document.addEventListener('DOMContentLoaded',()=>{route();});

if(document.readyState!=='loading')route();
