/* ================= كورسات الكلية — التطبيق ================= */
const KEY='uni_v1';
let ST=JSON.parse(localStorage.getItem(KEY)||'{}');
const save=()=>localStorage.setItem(KEY,JSON.stringify(ST));
const ar=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const app=document.getElementById('app');
let DATA=null;
const YT='https://www.youtube-nocookie.com/embed/';

function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);}
  t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200);}
function ls(id,n){ST[id]=ST[id]||{done:{},quiz:{}};return ST[id];}
function isDone(id,n){const s=ls(id);return !!s.done[n];}
function markDone(id,n,silent){
  const s=ls(id); if(s.done[n])return; s.done[n]=Date.now(); save();
  if(!silent){toast('الدرس اتسجل متمم ✓');}
}
function prog(id,list){const s=ls(id);const d=list.filter(l=>s.done[l.n]).length;return{d,t:list.length,pct:list.length?Math.round(d/list.length*100):0};}

/* ---------- speak ---------- */
function sayTerm(btn,txt){
  if(!('speechSynthesis' in window)){toast('المتصفح ده مش بيدعم النطق');return;}
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(txt);
  const vs=window.speechSynthesis.getVoices()||[];
  const v=vs.find(x=>/en(-|_)(US|GB)/i.test(x.lang))||vs.find(x=>/^en/i.test(x.lang));
  if(v)u.voice=v; u.lang=(v&&v.lang)||'en-US'; u.rate=.92;
  btn.classList.add('on'); u.onend=()=>btn.classList.remove('on');
  window.speechSynthesis.speak(u);
}

/* ---------- router ---------- */
window.addEventListener('hashchange',render);
function render(){
  const h=location.hash||'#/';
  const m=h.match(/^#\/([a-z0-9_-]+)(?:\/([a-z0-9]+))?/i);
  document.body.classList.remove('tabfile','tabboard');
  if(!DATA){app.innerHTML='<div class="loading">لحظة… بيحمّل المادة</div>';return;}
  if(!m||!m[1]) return subject('semi');
  if(m[2]) return lesson(m[1],m[2]);
  subject(m[1]);
  window.scrollTo(0,0);
}

/* ---------- subject page ---------- */
function subject(id){
  const C=DATA.course, L=DATA.lessons, p=prog(C.id,L), s=ls(C.id);
  const first=L.find(l=>!s.done[l.n])||L[0];
  const rows=L.map(l=>{
    const done=!!s.done[l.n];
    return `<a class="lrow" href="#/${C.id}/${l.n}">
      <div class="num ${done?'done':''}">${done?'✓':ar(l.n)}${done?'<i class="tick">✓</i>':''}</div>
      <div class="lb"><b>${l.t}</b><span>${l.chapter} · ${l.sections.length} أجزاء · ${l.dur||'—'}</span></div>
      <div class="go"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></div></a>`;
  }).join('');
  app.innerHTML=`<header class="top">
    <button class="back" onclick="location.href='./'"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
    <div class="tt"><b>${C.title}</b><span>كورسات الكلية · ${C.en}</span></div>
    <img class="lg" src="${C.logo}" alt=""></header>
  <div class="wrap">
    <div class="hero"><div class="hcard">
      <img src="${C.logo}" alt="">
      <div class="hx"><div class="en">University Courses</div>
        <h1>${C.title}</h1>
        <p>${C.desc}</p>
        <div class="pbar"><i style="width:${p.pct}%"></i></div>
        <div class="hstat"><span><b>${ar(p.d)}</b> من ${ar(p.t)} درس متمم</span><span>·</span><span><b>${ar(L.length)}</b> محاضرة</span></div>
      </div></div></div>
    <div class="btnrow">
      <a class="btn wide" href="#/${C.id}/${first.n}"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>${p.d?'كمّل من حيث وقفت':'ابدأ الدرس الأول'}</a>
      <a class="btn ghost" href="#/${C.id}/b"><svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5 9-5zm0 8l9 5-9 5-9-5 9-5z"/></svg>الأساسيات</a>
    </div>
    <div class="sec"><h2>الدروس <small>${ar(L.length)} محاضرة · من ملفات الجامعة</small></h2>${rows}</div>
    <div class="note">الشرح كله من ملف محاضراتك (Ch1–Ch6) — النص الأصلي على شمال الشاشة والسبورة على يمينها. أسئلة أي درس تسجل تلقائيًا لما تحلها.</div>
  </div>`;
}

/* ---------- lesson page ---------- */
function lesson(cid,key){
  const C=DATA.course;
  const isB=key==='b';
  const L=isB?DATA.basics:DATA.lessons.find(l=>String(l.n)===key);
  if(!L){location.hash='#/'+cid;return;}
  const done=isDone(C.id,key);
  const s=ls(C.id);
  L.quiz=L.quiz||[];
  const qdone=(s.quiz[key]||[]).length>=L.quiz.length;

  /* --- الملف (شمال) --- */
  const filePane=L.sections.map((sec,i)=>`<div class="fsec" data-i="${i}" id="f${i}">
      <h4><i>${ar(i+1)}</i>${sec.h}</h4>
      ${(sec.blocks||[]).map(b=>b.en?`<p class="en">${b.en}</p>`:'').join('')}
    </div>`).join('');

  /* --- السبورة (يمين) --- */
  const boardPane=L.sections.map((sec,i)=>`<div class="bsec" data-i="${i}" id="b${i}">
      <h4><i>${ar(i+1)}</i>${sec.h}</h4>
      <div class="figwrap">${renderFig(sec.vis)}</div>
      ${(sec.note||[]).map(n=>`<p class="bnote">${n}</p>`).join('')}
      ${sec.formula?`<div class="formula">${sec.formula}</div>`:''}
      ${sec.photo?`<figure class="photo"><img src="${sec.photo.src}" alt="" loading="lazy"><figcaption>${sec.photo.cap}</figcaption></figure>`:''}
      ${sec.clip?`<div class="clip" data-yt="${sec.clip.id}" data-title="${sec.clip.title}">
        <div class="pl"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
        <div class="cx"><b>${sec.clip.title}</b><span>مقطع حقيقي · يوتيوب</span></div></div>`:''}
    </div>`).join('');

  /* --- الشرح الكامل + أهم النقاط --- */
  const exp=L.sections.map((sec,i)=>`<h5>${ar(i+1)}. ${sec.h}</h5>
     ${(sec.blocks||[]).map(b=>b.en?`<p class="q">${b.en}</p>`:'').join('')}
     ${(sec.blocks||[]).filter(b=>b.ar).map(b=>`<p>${b.ar}</p>`).join('')}`).join('');

  const terms=L.terms.map(t=>`<div class="term">
      <button class="say" data-say="${t.en.replace(/"/g,'&quot;')}"><svg viewBox="0 0 24 24"><path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2a4.5 4.5 0 00-2.5-4v8a4.5 4.5 0 002.5-4zM14 3v2a7 7 0 010 14v2a9 9 0 000-18z"/></svg></button>
      <div class="tw"><b>${t.en}</b><span>${t.ar} · ${t.say||''}</span></div></div>`).join('');

  const quiz=L.quiz.map((q,qi)=>`<div class="qz" data-q="${qi}">
      <div class="qq">${ar(qi+1)}. ${q.q}</div>
      ${q.o.map((o,oi)=>`<div class="opt" data-o="${oi}"><span class="k">${'أبجد'[oi]||oi+1}</span><span>${o}</span></div>`).join('')}
      <div class="why">${q.why||''}</div></div>`).join('');

  const chap=(L.ch||[]).map((c,i)=>`<button data-t="${c.t}">${c.time} · ${c.title}</button>`).join('');

  const topBar=`<header class="top">
    <button class="back" onclick="location.hash='#/${C.id}'"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
    <div class="tt"><b>${isB?'الأساسيات: '+L.t:L.t}</b><span>${isB?'قبل ما تبدأ المحاضرات':L.chapter} · ${ar(L.sections.length)} أجزاء</span></div>
    <img class="lg" src="${C.logo}" alt=""></header>`;
  const stage = isB
   ? `<div class="wrap" style="padding-top:8px">${L.sections.map((sec,i)=>`<div class="card" style="background:#0c1420;border-color:#1b2a3f;color:#e8eef7">
        <h3 style="color:#ffc247"><span class="ic" style="background:#1b2a3f">${ar(i+1)}</span>${sec.h}</h3>
        <div class="figwrap" style="border:0;padding:0">${renderFig(sec.vis)}</div>
        ${(sec.note||[]).map(n=>`<p class="bnote">${n}</p>`).join('')}</div>`).join('')}</div>`
   : `<div class="mtoggle">
    <button data-tab="file">ملف المحاضرة</button>
    <button data-tab="board">السبورة</button>
  </div>
  <div class="split">
    <div class="pane file"><div class="plabel"><span class="dot"></span>ملف المحاضرة<span class="sp"></span><button id="expFile">تكبير</button></div>${filePane}</div>
    <div class="pane board"><div class="plabel"><span class="dot"></span>السبورة — الشرح المرئي<span class="sp"></span><button id="expBoard">تكبير</button></div>${boardPane}</div>
  </div>`;
  app.innerHTML=topBar+stage+`
  <div class="cb">
    <div class="card"><h3><span class="ic"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>فيديو ${isB?'الأساسيات':'الدرس'}</h3>
      ${L.v?`<div class="player"><span class="badge">${L.dur||''}</span>
        <video id="vid" controls playsinline preload="metadata" poster="${L.poster||''}">
          <source src="${L.v}" type="video/mp4">${L.cc?`<track kind="subtitles" srclang="ar" label="عربي" src="${L.cc}" default>`:''}</video></div>
        <div class="chap">${chap}</div>`
       :`<div class="bnote" style="color:#6f7683">الفيديو بيتجهز — الشرح المكتوب والسبورة كاملين تحت.</div>`}
    </div>
    ${isB?'':`<div class="card"><h3><span class="ic"><svg viewBox="0 0 24 24"><path d="M4 5h16v2H4zm0 6h16v2H4zm0 6h10v2H4z"/></svg></span>الشرح — من ملف المحاضرة</h3><div class="exp">${exp}</div></div>`}
    <div class="card"><h3><span class="ic"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zm1 13h-2v-2h2zm0-4h-2V7h2z"/></svg></span>أهم الكلمات بالنطق</h3>
      <div class="terms">${terms}</div></div>
    <div class="card"><h3><span class="ic"><svg viewBox="0 0 24 24"><path d="M9 16l-4-4 1.4-1.4L9 13.2l7.6-7.6L18 7z"/></svg></span>الملخص في جملتين</h3>
      ${(L.summary||[]).map((x,i)=>`<div class="sumline"><i>${i+1}</i><div>${x}</div></div>`).join('')}</div>
    <div class="card"><h3><span class="ic"><svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.2 6.8.9-5 4.7 1.3 6.7L12 17.3 5.9 20.5 7.3 13.8 2.3 9.1l6.8-.9z"/></svg></span>أهم النقاط</h3>
      <ul class="keyp">${(L.key||[]).map(k=>`<li>${k}</li>`).join('')}</ul></div>
    <div class="card"><h3><span class="ic"><svg viewBox="0 0 24 24"><path d="M4 4h16v2H4zm0 6h10v2H4zm0 6h16v2H4z"/></svg></span>أسئلة الدرس <small style="font-weight:600;color:#6f7683;font-size:11.5px">· ${ar(L.quiz.length)} سؤال</small></h3>
      ${quiz}
      <div class="qdone" id="qdone" style="display:${qdone?'flex':'none'}"><svg viewBox="0 0 24 24"><path d="M9 16l-4-4 1.4-1.4L9 13.2l7.6-7.6L18 7z"/></svg>الدرس اتسجل متمم ✓</div>
      <div class="prog"><div class="pbar"><i style="width:${qdone?100:0}%" id="qp"></i></div><span id="qt">${ar((s.quiz[key]||[]).length)} / ${ar(L.quiz.length)}</span></div>
    </div>
    ${L.practice?`<div class="card"><h3><span class="ic"><svg viewBox="0 0 24 24"><path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"/></svg></span>العملي</h3>
      <div class="exp">${L.practice.map(p=>`<p><b>${p.h}</b><br>${p.d}</p>`).join('')}</div></div>`:''}
    <div class="note">الشرح من ملف محاضرة الجامعة بس. لو لقيت جزء مش موجود في الملف، قولي وأنا أطلبه منك.</div>
  </div>`;
  if(window.innerWidth<900&&document.querySelector('.mtoggle')){document.body.classList.add('tabfile');const b0=document.querySelectorAll('.mtoggle button')[0];if(b0)b0.classList.add('on');}
  wire(L,cid,key);
  window.scrollTo(0,0);
}

/* ---------- interactions ---------- */
function wire(L,cid,key){
  const s=ls(cid);
  /* tabs */
  document.querySelectorAll('.mtoggle button').forEach(b=>b.onclick=()=>{
    document.body.classList.toggle('tabfile',b.dataset.tab==='file');
    document.body.classList.toggle('tabboard',b.dataset.tab==='board');
    document.querySelectorAll('.mtoggle button').forEach(x=>x.classList.toggle('on',x===b));
  });
  /* sync panes */
  const fs=document.querySelectorAll('.fsec'), bs=document.querySelectorAll('.bsec');
  const focus=(i,scroll)=>{
    fs.forEach(x=>x.classList.toggle('on',+x.dataset.i===i));
    bs.forEach(x=>x.classList.toggle('on',+x.dataset.i===i));
    if(scroll){const t=document.getElementById('b'+i); if(t)t.scrollIntoView({block:'start',behavior:'smooth'});}
  };
  fs.forEach(x=>x.onclick=()=>focus(+x.dataset.i,true));
  bs.forEach(x=>x.onclick=()=>focus(+x.dataset.i,false));
  focus(0,false);
  /* expand */
  const expFile=document.getElementById('expFile'), expBoard=document.getElementById('expBoard');
  if(expFile)expFile.onclick=()=>{const p=document.querySelector('.pane.file');p.style.position='fixed';p.style.inset='58px 0 0 0';p.style.zIndex=70;
    const b=document.createElement('button');b.textContent='رجوع';b.style.cssText='position:fixed;bottom:16px;left:16px;z-index:80;border:0;background:#0e1622;color:#fff;padding:10px 16px;border-radius:12px;font-weight:800';
    b.onclick=()=>{p.style.position='';p.style.inset='';p.style.zIndex='';b.remove();};document.body.appendChild(b);};
  if(expBoard)expBoard.onclick=()=>{const p=document.querySelector('.pane.board');p.style.position='fixed';p.style.inset='58px 0 0 0';p.style.zIndex=70;
    const b=document.createElement('button');b.textContent='رجوع';b.style.cssText='position:fixed;bottom:16px;left:16px;z-index:80;border:0;background:#b6e23a;color:#16210a;padding:10px 16px;border-radius:12px;font-weight:800';
    b.onclick=()=>{p.style.position='';p.style.inset='';p.style.zIndex='';b.remove();};document.body.appendChild(b);};
  /* clips */
  document.querySelectorAll('.clip').forEach(c=>c.onclick=()=>{
    if(c.querySelector('.vwrap'))return;
    const d=document.createElement('div');d.className='vwrap';
    d.innerHTML=`<iframe src="${YT}${c.dataset.yt}?autoplay=1&rel=0" allow="accelerometer;autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe>`;
    c.appendChild(d);
  });
  /* speak */
  document.querySelectorAll('.say').forEach(b=>b.onclick=e=>{e.stopPropagation();sayTerm(b,b.dataset.say);});
  /* video chapters */
  const vid=document.getElementById('vid');
  document.querySelectorAll('.chap button').forEach(b=>b.onclick=()=>{
    if(!vid)return; vid.currentTime=+b.dataset.t; vid.play().catch(()=>{});
    document.querySelectorAll('.chap button').forEach(x=>x.classList.toggle('on',x===b));
  });
  /* quiz */
  s.quiz[key]=s.quiz[key]||[];
  document.querySelectorAll('.qz').forEach(qz=>{
    const qi=+qz.dataset.q;
    const opts=qz.querySelectorAll('.opt');
    opts.forEach(o=>o.onclick=()=>{
      if(qz.dataset.locked)return;
      const pick=+o.dataset.o, a=L.quiz[qi].a;
      opts.forEach(x=>x.classList.remove('pick'));
      o.classList.add('pick');
      if(pick===a){o.classList.add('ok');}
      else{o.classList.add('no');opts[a].classList.add('ok');}
      qz.querySelector('.why').classList.add('on');
      qz.dataset.locked='1';
      if(!s.quiz[key].includes(qi)){s.quiz[key].push(qi);save();}
      const n=s.quiz[key].length;
      const qp=document.getElementById('qp'), qt=document.getElementById('qt');
      if(qp)qp.style.width=Math.round(n/L.quiz.length*100)+'%';
      if(qt)qt.textContent=ar(n)+' / '+ar(L.quiz.length);
      if(n>=L.quiz.length){
        document.getElementById('qdone').style.display='flex';
        markDone(cid,key);
      }
    });
  });
  /* resume answered */
  (s.quiz[key]||[]).forEach(qi=>{
    const qz=document.querySelector(`.qz[data-q="${qi}"]`); if(!qz)return;
    const opts=qz.querySelectorAll('.opt');
    opts[L.quiz[qi].a].classList.add('ok');
    qz.querySelector('.why').classList.add('on');
    qz.dataset.locked='1';
  });
}

/* ---------- boot ---------- */
fetch('content/uni-semi.json',{cache:'no-store'})
  .then(r=>r.json())
  .then(j=>{DATA=j;render();})
  .catch(e=>{app.innerHTML='<div class="loading">مش قادر يحمّل المحتوى</div>';console.error(e);});
