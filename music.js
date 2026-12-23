/* ===== music-app shell for the study site (كورسات الكلية) ===== */
(function(){
"use strict";

var app=document.getElementById("app");

/* ---------- data ---------- */
var DATA={
  courses:[
    {
      id:"semi",
      name:"أشباه موصلات",
      en:"Semiconductor Physics",
      tag:"مادة كلية",
      dir:"media/semi",
      logo:"media/semi/logo.png",
      desc:"مادة أشباه الموصلات — الشرح من ملف المحاضرة نفسه: بنمشي على كل جزء، نقراه ونترجمه ونشرحه، وفي الآخر ملخص وأهم نقاط واختبار على شكل الامتحان.",
      lectures:[
        {
          n:0,
          t:"الأساسيات · قبل ما نبدأ",
          d:"الوحدات والرموز والتفاضل — اللي المفروض تعرفه قبل المحاضرات",
          dur:"21:44",
          video:"https://github.com/att645355/study/releases/download/media-v3/assets__semi__l0_basics_1080.mp4",
          poster:"media/semi/l0-poster.jpg",
          ready:false,
          content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]}}
        },
        {
          n:1,
          t:"Chapter 1 · Basic Concepts",
          d:"المفاهيم الأساسية · ملف المحاضرة",
          dur:"86:19",
          pages:19,
          video:"https://github.com/att645355/study/releases/download/media-v3/assets__semi__l1_1080.mp4",
          poster:"media/semi/l1-poster.jpg",
          ready:false,
          content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]}}
        },
        {
          n:2,
          t:"Chapter 2 · Basic Laws",
          d:"قانون أوم وكيرشوف والتوالي والتوازي · ملف المحاضرة",
          dur:"90:37",
          pages:37,
          video:"https://github.com/att645355/study/releases/download/media-v3/assets__semi__l2_1080.mp4",
          poster:"media/semi/l2-poster.jpg?v=2",
          ready:false,
          content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]}}
        },
        {
          n:3,
          t:"Chapter 3 · Methods of Analysis",
          d:"التحليل بالعُقد ومصادر الجهد ودوائر الترانزستور · ملف المحاضرة",
          dur:"67:30",
          pages:18,
          video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l3_1080.mp4",
          poster:"media/semi/l3-poster.jpg?v=2",
          ready:false,
          content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]}}
        }
      ]
    },
    {
      id:"math0",
      name:"ماث 0",
      en:"Mathematics 0",
      tag:"مادة كلية",
      dir:"media/math0",
      logo:"media/math0/logo.webp",
      photo:true,
      desc:"ماث 0 — شرح م. مصطفى العطار للسكاشن ١–١١، مع ملخص وأهم النقاط واختبار لكل سكشن. كل سكشن فيه فيديو الشرح ومعاه ملخص وأهم النقاط والقوانين واختبار.",
      lectures:[
        {n:1, t:"السكشن 1: العد والتباديل والتوافيق", d:"شرح م. مصطفى العطار — السكشن 1", dur:"", pages:0, ready:true, yt:"VIfF_Ipgce4", poster:"media/math0/l1.jpg", vtt:"media/math0/l1.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:2, t:"السكشن 2: التباديل والتوافيق (Permutations & Combinations)", d:"شرح م. مصطفى العطار — السكشن 2", dur:"", pages:0, ready:true, yt:"ivHBlBsEHjc", poster:"media/math0/l2.jpg", vtt:"media/math0/l2.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:3, t:"السكشن 3: نظرية ذات الحدين (Binomial Theorem)", d:"شرح م. مصطفى العطار — السكشن 3", dur:"", pages:0, ready:true, yt:"Uo66FYm9OU4", poster:"media/math0/l3.jpg", vtt:"media/math0/l3.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:4, t:"السكشن 4: تمارين Binomial Theorem", d:"شرح م. مصطفى العطار — السكشن 4", dur:"", pages:0, ready:true, yt:"avJ0Ba5sJ4M", poster:"media/math0/l4.jpg", vtt:"media/math0/l4.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:5, t:"السكشن 5: المحددات (Determinants)", d:"شرح م. مصطفى العطار — السكشن 5", dur:"", pages:0, ready:true, yt:"bVjCklEQm4I", poster:"media/math0/l5.jpg", vtt:"media/math0/l5.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:6, t:"السكشن 6: المصفوفات (Matrices) وعملياتها", d:"شرح م. مصطفى العطار — السكشن 6", dur:"", pages:0, ready:true, yt:"MhxLmQ36EZ4", poster:"media/math0/l6.jpg", vtt:"media/math0/l6.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:7, t:"السكشن 7: معكوس المصفوفة (Matrix Inverse)", d:"شرح م. مصطفى العطار — السكشن 7", dur:"", pages:0, ready:true, yt:"9wvWDmBtPVk", poster:"media/math0/l7.jpg", vtt:"media/math0/l7.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:8, t:"السكشن 8: الأعداد المركبة (Complex Numbers)", d:"شرح م. مصطفى العطار — السكشن 8", dur:"", pages:0, ready:true, yt:"tCWJIOvFO3M", poster:"media/math0/l8.jpg", vtt:"media/math0/l8.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:9, t:"السكشن 9: Argand Plane والصيغة القطبية", d:"شرح م. مصطفى العطار — السكشن 9", dur:"", pages:0, ready:true, yt:"WwRoNxtGh5k", poster:"media/math0/l9.jpg", vtt:"media/math0/l9.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:10, t:"السكشن 10: الضرب والقوى والجذور للأعداد المركبة", d:"شرح م. مصطفى العطار — السكشن 10", dur:"", pages:0, ready:true, yt:"t52RUX838Q8", poster:"media/math0/l10.jpg", vtt:"media/math0/l10.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:11, t:"السكشن 11: المتجهات وعملياتها (Vectors and Vector Operations)", d:"شرح م. مصطفى العطار — السكشن 11", dur:"", pages:0, ready:true, yt:"KD2-imfg9Pk", poster:"media/math0/l11.jpg", vtt:"media/math0/l11.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}}
      ]
    }
  ]
};
window.MA_DATA=DATA;

/* ---------- state ---------- */
function ls(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var FAV=ls("ma.fav",{}), FOL=ls("ma.follow",{}), DONE=ls("ma.done",{}), POS=ls("ma.pos",{});

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ar(n){return String(n).replace(/\d/g,function(d){return"٠١٢٣٤٥٦٧٨٩"[d]})}

/* ---------- icons ---------- */
var I={
  back:'<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  chevL:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.35-7-9a4 4 0 017-2.65A4 4 0 0119 11c0 4.65-7 9-7 9z"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  pause:'<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
  vol:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z"/><path d="M15.4 9a4.2 4.2 0 010 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M17.8 6.6a7.4 7.4 0 010 10.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  mute:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z"/><path d="M16 9.6l4.4 4.8M20.4 9.6L16 14.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
  fs:'<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next:'<svg viewBox="0 0 24 24"><path d="M6 5l9 7-9 7zM18 5v14" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  dots:'<span class="dot"></span>',
  file:'<svg viewBox="0 0 24 24"><path d="M14 3v5h5"/><path d="M19 21H5V3h9l5 5v13z"/></svg>',
  book:'<svg viewBox="0 0 24 24"><path d="M4 5c3-1 6-.5 8 1.5v13c-2-2-5-2.5-8-1.5zM20 5c-3-1-6-.5-8 1.5v13c2-2 5-2.5 8-1.5z"/></svg>',
  check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};

function courseById(id){for(var i=0;i<DATA.courses.length;i++)if(DATA.courses[i].id===id)return DATA.courses[i];return null}
function key(c,l){return c.id+":"+l.n}
function isFav(c){return !!FAV[c.id]}
function isFollow(c){return !!FOL[c.id]}
function isDone(c,l){return !!DONE[key(c,l)]}
function doneCount(c){var n=0;c.lectures.forEach(function(l){if(isDone(c,l))n++});return n}
function contentReady(l){return !!(l.content&&((l.content.sharh&&l.content.sharh.length)||l.content.summary||(l.content.points&&l.content.points.length)||(l.content.exam&&l.content.exam.qs&&l.content.exam.qs.length)||(l.content.words&&l.content.words.length)))}

function thumb(c,size){
  return '<div class="mathumb'+(c.photo?' plogo':'')+'"><img src="'+esc(c.logo)+'" alt=""></div>';
}

/* ---------- course list ---------- */
function coursesPage(){
  document.body.classList.add("ma-mode");
  document.title="الكورسات";
  var h='<div class="ma malight"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/\'">'+I.back+'</button>'
    +'</div>'
    +'<div class="mawrap"><div class="masec">كورسات الكلية <span>'+ar(DATA.courses.length)+'</span></div><div class="malist">';
  DATA.courses.forEach(function(c){
    var n=c.lectures.length, dn=doneCount(c);
    h+='<div class="marow" onclick="location.hash=\'#/c/'+c.id+'\'">'
      +thumb(c)
      +'<div class="marowtxt"><b>'+esc(c.name)+'</b><small>'+esc(c.tag)+' · '+(n?(ar(n)+' محاضرة'+(dn?' · خلصت '+ar(dn):'')):'المحتوى بيتجهز')+'</small></div>'
      +'<div class="marowacts">'
        +'<button class="maico fav'+(isFav(c)?' on':'')+'" data-fav="'+c.id+'" aria-label="مفضلة">'+I.heart+'</button>'
        +'<button class="maico" data-menu="'+c.id+'" aria-label="خيارات">'+I.dots+'</button>'
      +'</div></div>';
  });
  h+='</div></div></div>';
  app.innerHTML=h;
  wire();
}

/* ---------- course page ---------- */
function coursePage(id){
  var c=courseById(id);
  if(!c){location.hash="#/courses";return}
  document.body.classList.add("ma-mode");
  document.title=c.name;
  var n=c.lectures.length, dn=doneCount(c), pct=n?Math.round(dn/n*100):0;
  var resume=null;
  c.lectures.forEach(function(l){if(!resume&&!isDone(c,l))resume=l});
  var h='<div class="ma"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/courses\'">'+I.back+'</button>'
    +'</div>'
    +'<div class="mawrap">'
      +'<div class="mahero">'
        +'<div class="txt">'
          +'<h1>'+esc(c.name)+'</h1>'
          +'<div class="meta">'+esc(c.en)+' · '+(n?ar(n)+' محاضرة':'المحتوى بيتجهز')+'</div>'
          +'<p class="desc">'+esc(c.desc)+'</p>'
          +'<div class="mabtns">'
            +'<button class="mabtn primary" id="maResume">'+(resume?'<span>'+I.play+'</span>':'')+'متابعة</button>'
            +'<button class="mabtn ghost'+(isFollow(c)?' on':'')+'" id="maFollow">'+I.heart+'<span>متابع</span></button>'
          +'</div>'
          +'<div class="maprog"><div class="maprogbar"><i style="width:'+pct+'%"></i></div><span>خلصت '+ar(dn)+' من '+ar(n)+'</span></div>'
          +'<div class="machips">'+["الشرح","أهم الكلمات","ملخص المحاضرة","أهم النقاط","القوانين","ملفات المحاضرة","الاختبار"].map(function(x){return '<span class="machip">'+x+'</span>'}).join("")+'</div>'
        +'</div>'
        +'<div class="cover'+(c.photo?' plogo':'')+'"><img src="'+esc(c.logo)+'" alt="'+esc(c.name)+'"></div>'
      +'</div>'
      +'<div class="masec">المحاضرات <span>'+(n?ar(n):'')+'</span></div>';
  if(!n){
    h+='<div class="maempty"><img class="'+(c.photo?'plogo':'')+'" src="'+esc(c.logo)+'" alt=""><b>المحتوى بيتجهز</b><p>أول ما تخلص المحاضرة الأولى هتلاقيها هنا: الشرح، أهم الكلمات، الملخص، أهم النقاط، ملفات المحاضرة، والاختبار.</p></div>';
  }else{
    h+='<div class="malist">';
    c.lectures.forEach(function(l){
      h+='<div class="marow'+(isDone(c,l)?' done':'')+'" onclick="location.hash=\'#/c/'+c.id+'/'+l.n+'\'">'
        +thumb(c)
        +'<div class="marowtxt"><b>'+esc(l.t)+'</b><small>'+esc(l.d)+'</small></div>'
        +'<div class="marowacts">'
          +'<button class="maico fav'+(isFav({id:key(c,l)})?' on':'')+'" data-favlec="'+key(c,l)+'" aria-label="مفضلة">'+I.heart+'</button>'
          +'<button class="maico" data-menulec="'+key(c,l)+'" aria-label="خيارات">'+I.dots+'</button>'
        +'</div></div>';
    });
    h+='</div>';
  }
  h+='<div class="mahow">'
    +'<div><b>١ · نقرا</b><span>بنمشي على ملف المحاضرة جزء جزء، من أول صفحة لآخرها.</span></div>'
    +'<div><b>٢ · نترجم ونشرح</b><span>كل جملة إنجليزي جنبها ترجمتها، وبعدها الشرح بالمصري.</span></div>'
    +'<div><b>٣ · نختبر</b><span>ملخص وأهم نقاط واختبار على شكل الامتحان — وأي إجابة تخلّص المحاضرة.</span></div>'
    +'</div>';
  h+='</div></div>';
  app.innerHTML=h;

  var rb=document.getElementById("maResume");
  if(rb)rb.onclick=function(){ if(resume)location.hash='#/c/'+c.id+'/'+resume.n; else if(n)location.hash='#/c/'+c.id+'/'+c.lectures[0].n; };
  var fb=document.getElementById("maFollow");
  if(fb)fb.onclick=function(){
    if(FOL[c.id]){delete FOL[c.id];lsSet("ma.follow",FOL);fb.classList.remove("on")}
    else{FOL[c.id]=1;lsSet("ma.follow",FOL);fb.classList.add("on")}
  };
  wire();
  renderPlayer(c,null);
}

/* ---------- lecture page ---------- */
var TAB=0;
var TABS=["الشرح","أهم الكلمات","ملخص المحاضرة","أهم النقاط","القوانين","ملفات المحاضرة","الاختبار"];

function lecturePage(cid,n){
  var c=courseById(cid);
  if(!c){location.hash="#/courses";return}
  var q=String(n).split("?")[1]||"", tn=String(n).split("?")[0], startTab=0;
  q.split("&").forEach(function(kv){var a=kv.split("=");if(a[0]==="tab")startTab=Math.max(0,Math.min(TABS.length-1,+a[1]||0))});
  n=tn;
  var l=null;
  c.lectures.forEach(function(x){if(String(x.n)===String(n))l=x});
  if(!l){location.hash='#/c/'+c.id;return}
  document.body.classList.add("ma-mode");
  document.title=l.t;
  TAB=0;
  var idx=c.lectures.indexOf(l), next=c.lectures[idx+1];
  var meta=[];
  if(l.dur)meta.push(ar(l.dur));
  if(l.pages)meta.push(ar(l.pages)+' صفحة');
  meta.push(l.ready?'جاهزة':'المحتوى بيتجهز');

  var h='<div class="ma"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/c/'+c.id+'\'">'+I.back+'</button>'
    +'<button class="macircle" data-favlec="'+key(c,l)+'" id="maTopFav" aria-label="مفضلة">'+I.heart+'</button>'
    +'</div><div class="mawrap narrow">'
    +'<div class="mavideo'+(l.yt&&!l.video?' yt':'')+'">';
  var mdir=c.dir||'media/semi';
  var vurl=l.video||(mdir+'/l'+l.n+'.mp4');
  if(l.video){
    h+='<video id="maVid" playsinline preload="metadata"'+(l.poster?' poster="'+esc(l.poster)+'"':'')+' src="'+esc(l.video)+'">'
      +(l.vtt?'<track kind="subtitles" src="'+esc(l.vtt)+'" srclang="ar" label="عربي" default>':'')+'</video>'
      +'<div class="mvbar">'
        +'<button class="mvb" id="mvPlay" type="button" aria-label="تشغيل">'+I.play+'</button>'
        +'<span class="mvt" id="mvCur">0:00</span>'
        +'<div class="mvseekwrap"><input id="mvSeek" type="range" min="0" max="1000" value="0" step="1" aria-label="التقدم"></div>'
        +'<span class="mvt" id="mvDur">--:--</span>'
        +'<button class="mvb mvtxt" id="mvSpeed" type="button" aria-label="السرعة">1×</button>'
        +'<button class="mvb" id="mvMute" type="button" aria-label="الصوت">'+I.vol+'</button>'
        +'<input class="mvvol" id="mvVol" type="range" min="0" max="100" value="100" step="1" aria-label="مستوى الصوت">'
        +'<button class="mvb" id="mvFs" type="button" aria-label="ملء الشاشة">'+I.fs+'</button>'
      +'</div>'
      +'<div class="mvspeed" id="mvSpeedMenu" hidden></div>';
  }else if(l.yt){
    h+='<button class="mavyt" id="maYt" type="button" data-yt="'+esc(l.yt)+'">'
      +'<span class="mavimg"><img src="https://i.ytimg.com/vi/'+esc(l.yt)+'/hqdefault.jpg" alt="" loading="lazy">'
      +'<span class="mavpl">'+I.play+'</span></span>'
      +'<span class="mavtx"><span class="mavt"><b>شرح م. مصطفى العطار</b><small>اضغط تتفرج هنا في الصفحة</small></span>'
      +'<span class="mavar">'+I.next+'</span></span></button>';
  }else{
    h+=' <div class="mvph" id="maVph"><img class="'+(c.photo?'plogo':'')+'" src="'+esc(c.logo)+'" alt=""><div class="mvpp">'+I.play+'</div><span>الفيديو بيتجهز</span></div>';
  }
  h+='</div>'
    +'<h1 class="malecTitle">'+esc(l.t)+'</h1>'
    +'<p class="malecSub">'+esc(l.d)+'</p>'
    +'<div class="malecmeta">'+meta.map(function(m){return '<span>'+esc(m)+'</span>'}).join('<span class="dotsep"></span>')+'</div>'
    +'<div class="malecacts">'
      +(next?'<button class="mabtn ghost" onclick="location.hash=\'#/c/'+c.id+'/'+next.n+'\'">المحاضرة اللي بعدها</button>':'')
      +'<button class="mabtn ghost'+(isFav({id:key(c,l)})?' on':'')+'" data-favlec="'+key(c,l)+'" id="maFavBtn">'+I.heart+'<span>مفضلة</span></button>'
    +'</div>'
    +'<div class="matabs" id="maTabs">'+TABS.map(function(t,i){return '<button class="matab'+(i===startTab?' on':'')+'" data-tab="'+i+'">'+t+'</button>'}).join('')+'</div>'
    +'<div class="mapane" id="maPane"></div>'
    +'</div></div>';
  app.innerHTML=h;

  var pane=document.getElementById("maPane");
  function showTab(i){
    TAB=i;
    document.querySelectorAll(".matab").forEach(function(b){b.classList.toggle("on",+b.getAttribute("data-tab")===i)});
    pane.innerHTML=paneHTML(c,l,i);
    renderMath(pane)
    pane.style.animation="none";void pane.offsetWidth;pane.style.animation="";
    wire();
  }
  document.querySelectorAll(".matab").forEach(function(b){b.onclick=function(){showTab(+b.getAttribute("data-tab"))}});
  try{var ab=document.querySelector(".matab.on");if(ab&&ab.scrollIntoView)ab.scrollIntoView({inline:"center",block:"nearest"})}catch(e){}
  showTab(startTab);
  wire();
  wireVideo();

  /* يوتيوب: بيشتغل جوه الصفحة بنفس المشغل */
  var ytBtn=document.getElementById("maYt");
  if(ytBtn)ytBtn.onclick=function(){startYt(ytBtn.getAttribute("data-yt"))};

  /* الفيديو: لو الملف اتحط في مكانه بيظهر لوحده */
  if(!l.video){
    fetch(vurl,{method:"HEAD",cache:"no-store"}).then(function(r){
      if(!r||!r.ok)return;
      var box=document.querySelector(".mavideo");if(!box)return;
      box.innerHTML='<video id="maVid" playsinline preload="metadata" src="'+vurl+'"></video>';
      var v=box.querySelector("video"),po=mdir+'/l'+l.n+'-poster.jpg';
      fetch(po,{method:"HEAD",cache:"no-store"}).then(function(x){if(x.ok)v.setAttribute("poster",po)}).catch(function(){});
    }).catch(function(){});
  }

  /* المحتوى: بيتحمّل من ملف المحاضرة لو موجود */
  var hasContent=!!(l.content&&((l.content.sharh&&l.content.sharh.length)||l.content.summary||(l.content.points&&l.content.points.length)||(l.content.files&&l.content.files.length)||(l.content.exam&&l.content.exam.qs&&l.content.exam.qs.length)||(l.content.words&&l.content.words.length)));
  if(!hasContent){
    fetch(mdir+'/l'+l.n+'.json',{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(d){
      if(!d)return;
      l.content=d;l.ready=true;
      var pb=document.getElementById("maPane");if(pb){pb.innerHTML=paneHTML(c,l,TAB);renderMath(pb)}
      var mm=document.querySelector(".malecmeta");
      if(mm)mm.innerHTML=mm.innerHTML.replace("المحتوى بيتجهز","جاهزة");
      wire();
    }).catch(function(){});
  }
}

/* ---------- own video controls (no native menu) ---------- */
function fmtT(t){t=Math.max(0,Math.floor(t||0));var m=Math.floor(t/60),sec=t%60,hh=Math.floor(m/60);
  if(hh)return hh+':'+('0'+(m%60)).slice(-2)+':'+('0'+sec).slice(-2);
  return m+':'+('0'+sec).slice(-2)}
function wireVideo(){
  var v=document.getElementById("maVid");if(!v)return;
  var pb=document.getElementById("mvPlay"),cur=document.getElementById("mvCur"),dur=document.getElementById("mvDur"),
      sk=document.getElementById("mvSeek"),sp=document.getElementById("mvSpeed"),menu=document.getElementById("mvSpeedMenu"),
      mu=document.getElementById("mvMute"),vol=document.getElementById("mvVol"),fsb=document.getElementById("mvFs");
  if(!pb||!sk||!menu)return;
  function paint(){pb.innerHTML=v.paused?I.play:I.pause}
  function times(){
    cur.textContent=fmtT(v.currentTime);
    if(v.duration&&isFinite(v.duration))dur.textContent=fmtT(v.duration);
    if(!sk.dataset.drag)sk.value=String(Math.round((v.currentTime/(v.duration||1))*1000));
  }
  pb.onclick=function(){if(v.paused){v.play().catch(function(){})}else{v.pause()}};
  v.onplay=paint;v.onpause=paint;v.onended=paint;v.onloadedmetadata=times;v.ontimeupdate=times;
  sk.oninput=function(){sk.dataset.drag="1";cur.textContent=fmtT((sk.value/1000)*(v.duration||0))};
  sk.onchange=function(){delete sk.dataset.drag;if(v.duration)v.currentTime=(sk.value/1000)*v.duration};
  var SPEEDS=[0.75,1,1.25,1.5,1.75,2,2.5,3];
  menu.innerHTML=SPEEDS.map(function(x){return '<button type="button" data-s="'+x+'"'+(x===1?' class="on"':'')+'>'+(x===1?'عادي 1×':x+'×')+'</button>'}).join("");
  menu.querySelectorAll("button").forEach(function(b){
    b.onclick=function(ev){ev.stopPropagation();var x=+b.getAttribute("data-s");
      v.playbackRate=x;sp.textContent=(x===1?'1×':x+'×');menu.hidden=true;
      menu.querySelectorAll("button").forEach(function(y){y.classList.toggle("on",+y.getAttribute("data-s")===x)})};
  });
  sp.onclick=function(ev){ev.stopPropagation();menu.hidden=!menu.hidden};
  document.addEventListener("click",function(){menu.hidden=true});
  mu.onclick=function(){v.muted=!v.muted;mu.innerHTML=v.muted?I.mute:I.vol;vol.value=v.muted?0:Math.round(v.volume*100)};
  vol.oninput=function(){v.volume=vol.value/100;v.muted=(+vol.value===0);mu.innerHTML=v.muted?I.mute:I.vol};
  fsb.onclick=function(){var box=document.querySelector(".mavideo");
    if(document.fullscreenElement){document.exitFullscreen()}else if(box&&box.requestFullscreen){box.requestFullscreen()}};

  /* حفظ مكان الفيديو لكل محاضرة */
  var box=document.querySelector(".mavideo");
  var pk="ma.pos."+((v.getAttribute("src")||v.currentSrc||"").split("?")[0]);
  var lastSave=0;
  function savePos(force){
    try{
      if(!v.duration||!isFinite(v.duration))return;
      var t=v.currentTime;
      if(t<3||t>v.duration-3){localStorage.removeItem(pk);return}
      if(!force&&Date.now()-lastSave<2500)return;
      lastSave=Date.now();
      localStorage.setItem(pk,String(Math.round(t*10)/10));
    }catch(e){}
  }
  function restorePos(){
    try{
      var s=+localStorage.getItem(pk)||0;
      if(s>5&&(!v.duration||s<v.duration-5)){v.currentTime=s;times()}
    }catch(e){}
  }
  v.addEventListener("loadedmetadata",restorePos);
  if(v.readyState>=1)restorePos();
  v.addEventListener("timeupdate",function(){savePos(false)});
  v.addEventListener("pause",function(){savePos(true)});
  v.addEventListener("ended",function(){try{localStorage.removeItem(pk)}catch(e){}});
  window.addEventListener("pagehide",function(){savePos(true)});
  document.addEventListener("visibilitychange",function(){if(document.hidden)savePos(true)});

  /* دبل تاتش على جنب المشغل: +10 / -10 ثانية */
  var jump=document.createElement("div");jump.className="mvjump";jump.id="mvJump";box.appendChild(jump);
  var lastTap=0,lastX=0,lastY=0,jt=0;
  function flash(d){
    jump.textContent=(d>0?"+10 ثانية":"\u221210 ثانية");
    jump.className="mvjump "+(d>0?"r":"l");
    jump.style.opacity="1";
    clearTimeout(jt);jt=setTimeout(function(){jump.style.opacity="0"},800);
  }
  function seekBy(clientX){
    var r=box.getBoundingClientRect();
    var d=(clientX-r.left)/r.width>0.5?10:-10;
    var t=v.currentTime+d;
    if(t<0)t=0;
    if(v.duration&&t>v.duration-0.5)t=v.duration-0.5;
    v.currentTime=t;times();flash(d);savePos(true);
  }
  box.addEventListener("touchend",function(e){
    if(e.target.closest&&e.target.closest(".mvbar"))return;
    var tc=e.changedTouches&&e.changedTouches[0];if(!tc)return;
    var now=Date.now();
    if(now-lastTap<330&&Math.abs(tc.clientX-lastX)<45&&Math.abs(tc.clientY-lastY)<45){
      if(e.cancelable)e.preventDefault();
      lastTap=0;seekBy(tc.clientX);
    }else{lastTap=now;lastX=tc.clientX;lastY=tc.clientY}
  },{passive:false});
  box.addEventListener("dblclick",function(e){
    if(e.target.closest&&e.target.closest(".mvbar"))return;
    seekBy(e.clientX);
  });
  paint();times();
}

/* ---------- inline youtube (IFrame API, nocookie) ---------- */
var YTAPI=null,ytP=null;
function loadYT(cb){
  if(window.YT&&window.YT.Player)return cb(window.YT);
  if(YTAPI){YTAPI.push(cb);return}
  YTAPI=[cb];
  var t=document.createElement("script");
  t.src="https://www.youtube.com/iframe_api";document.head.appendChild(t);
  var prev=window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady=function(){
    if(prev)try{prev()}catch(e){}
    var q=YTAPI||[];YTAPI=null;
    q.forEach(function(f){try{f(window.YT)}catch(e){}});
  };
}
function startYt(id){
  var box=document.querySelector(".mavideo");if(!box)return;
  box.classList.add("ytplay");
  box.innerHTML='<div class="mavembed"><div id="maYtFrame"></div></div>'
    +'<div class="mactl">'
      +'<button class="mactlbtn" id="maYtToggle" type="button">'+I.pause+'<span>وقّف</span></button>'
      +'<button class="mactlbtn mvtxt" id="maYtSpeed" type="button">1×</button>'
      +'<span class="mactlname">شرح م. مصطفى العطار</span>'
      +'<a class="mactlopen" href="https://www.youtube.com/watch?v='+esc(id)+'" target="_blank" rel="noopener">افتحه على يوتيوب</a>'
    +'</div>';
  loadYT(function(YT){
    ytP=new YT.Player("maYtFrame",{
      host:"https://www.youtube-nocookie.com",
      videoId:id,
      playerVars:{autoplay:1,rel:0,playsinline:1,modestbranding:1,origin:location.origin},
      events:{
        onReady:function(e){
          var p=e.target,yk="ma.pos.yt."+id;
          try{
            var s=+localStorage.getItem(yk)||0;
            if(s>5){p.seekTo(s,true)}
            p.__yk=yk;
            setInterval(function(){try{var t=p.getCurrentTime(),d=p.getDuration();
              if(d&&t>3&&t<d-3){if(!p.__s||Date.now()-p.__s>3000){p.__s=Date.now();localStorage.setItem(yk,String(Math.round(t)))}}}catch(x){}},2000);
          }catch(x){}
          try{e.target.playVideo()}catch(x){}
        },
        onStateChange:function(e){
          var b=document.getElementById("maYtToggle");if(!b)return;
          var playing=(e.data===1);
          b.innerHTML=(playing?I.pause:I.play)+'<span>'+(playing?"وقّف":"شغّل")+'</span>';
        }
      }
    });
  });
  var spb=document.getElementById("maYtSpeed");
  if(spb)spb.onclick=function(){
    var SPEEDS=[1,1.25,1.5,1.75,2,2.5,3],cur=+(spb.getAttribute("data-s")||1);
    var i=SPEEDS.indexOf(cur);var nx=SPEEDS[(i+1)%SPEEDS.length];
    spb.setAttribute("data-s",nx);spb.textContent=nx+'×';
    try{ytP.setPlaybackRate(nx)}catch(e){}
  };
  var tg=document.getElementById("maYtToggle");
  if(tg)tg.onclick=function(){
    try{
      if(!ytP)return;
      var st=ytP.getPlayerState();
      if(st===1){ytP.pauseVideo();}else{ytP.playVideo();}
    }catch(e){}
  };
}

function emptyBlock(c,what,msg){
  var body=msg||"هنكتبه من ملف المحاضرة نفسه — أول ما الفيديو والمحتوى يخلصوا هتلاقيه هنا.";
  return '<div class="maempty"><img class="'+(c.photo?'plogo':'')+'" src="'+esc(c.logo)+'" alt=""><b>'+esc(what)+(msg?'':' بيتجهز')+'</b><p>'+esc(body)+'</p></div>';
}

/* ---------- math rendering (KaTeX, bundled locally) ---------- */
var KXP=null;
function renderMath(el){
  if(!el||!el.textContent||el.textContent.indexOf("$")<0)return;
  if(!KXP)KXP=new Promise(function(res,rej){
    if(window.renderMathInElement&&window.katex&&window.katex.render)return res();
    var c=document.createElement("link");c.rel="stylesheet";c.href="assets/katex/katex.min.css";document.head.appendChild(c);
    var a=document.createElement("script");a.src="assets/katex/katex.min.js";
    a.onload=function(){var b=document.createElement("script");b.src="assets/katex/auto-render.min.js";
      b.onload=res;b.onerror=rej;document.head.appendChild(b)};
    a.onerror=rej;document.head.appendChild(a);
  });
  KXP.then(function(){
    try{
      window.renderMathInElement(el,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false});
      el.querySelectorAll(".katex").forEach(function(k){if(!k.closest(".katex-display")){k.setAttribute("dir","ltr");k.style.unicodeBidi="isolate"}});
    }catch(e){}
  }).catch(function(){});
}

function paneHTML(c,l,i){
  var ct=l.content||{};
  if(i===0){
    var sh=ct.sharh||[];
    if(!sh.length)return emptyBlock(c,"الشرح");
    return sh.map(function(b){
      if(b.h)return '<h3 class="mh">'+esc(b.h)+'</h3>';
      if(b.f)return '<div class="mf">$$'+esc(b.f)+'$$</div>';
      if(b.note)return '<div class="mnote">'+esc(b.note)+'</div>';
      if(b.list)return '<ul class="mlist">'+b.list.map(function(it){return '<li>'+esc(it)+'</li>'}).join('')+'</ul>';
      return '<div class="blk">'
        +(b.en?'<div class="men">'+esc(b.en)+'</div>':'')
        +(b.ar?'<div class="mtr">'+esc(b.ar)+'</div>':'')
        +(b.why?'<div class="mwhy">'+b.why+'</div>':'')
        +'</div>';
    }).join("");
  }
  if(i===1){
    var w=ct.words||[];
    if(!w.length)return emptyBlock(c,"أهم الكلمات","السكشن ده مفيهوش كلمات إنجليزي جديدة — المصطلحات اللي محتاجها كلها مشروحة في تبويب الشرح والملخص.");
    return '<div class="mawords">'+w.map(function(x,k){
      return '<div class="maword">'
        +'<div class="mwtop"><button class="mwsay" data-say="'+esc(x.w)+'"'+(x.a?' data-a="'+esc(x.a)+'"':'')+' aria-label="اسمع النطق">'+I.play+'</button>'
        +'<b class="mwen">'+esc(x.w)+'</b></div>'
        +'<div class="mwar">'+esc(x.ar||"")+'</div>'
        +(x.pr?'<div class="mwpr">'+esc(x.pr)+'</div>':'')
        +'</div>';
    }).join('')+'</div>';
  }
  if(i===2){
    if(!ct.summary)return emptyBlock(c,"ملخص المحاضرة");
    return '<div class="macard">'+ct.summary+'</div>';
  }
  if(i===3){
    var p=ct.points||[];
    if(!p.length)return emptyBlock(c,"أهم النقاط");
    return '<ul class="mapoints">'+p.map(function(x,k){
      return '<li><span class="mk">'+ar(k+1)+'</span><span>'+x+'</span></li>';
    }).join("")+'</ul>';
  }
  if(i===4){
    var lw=ct.laws||[];
    if(!lw.length)return emptyBlock(c,"القوانين","القوانين والمعادلات بتتكتب هنا لكل محاضرة — المحاضرة دي لسه من غير قوانين.");
    return '<div class="malaws">'+lw.map(function(x,k){
      return '<div class="malaw">'
        +'<div class="mlawtop"><span class="mlk">'+ar(k+1)+'</span><b>'+esc(x.n||"قانون")+'</b></div>'
        +'<div class="mlf">$$'+esc(x.f)+'$$</div>'
        +(x.ar?'<div class="mlar">'+esc(x.ar)+'</div>':'')
        +'</div>';
    }).join('')+'</div>';
  }
  if(i===5){
    var f=ct.files||[];
    if(!f.length)return emptyBlock(c,"ملفات المحاضرة");
    return '<div class="mafiles">'+f.map(function(x){
      return '<a class="mafile" href="'+esc(x.url)+'" target="_blank" rel="noopener">'
        +'<span class="fic">'+I.file+'</span><span class="ft"><b>'+esc(x.name)+'</b><small>'+esc(x.note||"")+'</small></span></a>';
    }).join("")+'</div>';
  }
  // exam
  var ex=ct.exam||{qs:[]};
  if(!ex.qs||!ex.qs.length)return emptyBlock(c,"الاختبار");
  var h=(ex.title?'<div class="masec" style="margin:0 2px 12px">'+esc(ex.title)+'</div>':'');
  h+=ex.qs.map(function(q,qi){
    return '<div class="maq" data-q="'+qi+'"><div class="qn">سؤال '+ar(qi+1)+'</div>'
      +'<div class="qt">'+esc(q.q)+'</div>'
      +(q.qAr?'<div class="qta">'+esc(q.qAr)+'</div>':'')
      +q.opts.map(function(o,oi){
        return '<button class="maopt" data-q="'+qi+'" data-o="'+oi+'"><span class="ol">'+String.fromCharCode(65+oi)+'</span>'
          +'<span class="ot">'+esc(o.t)+(o.tAr?'<span class="ota">'+esc(o.tAr)+'</span>':'')+'</span></button>';
      }).join("")
      +'<div class="mwhy">'+(q.why?esc(q.why):'')+'</div></div>';
  }).join("");
  return h;
}

/* ---------- exam + favorites wiring ---------- */
var mwAudio=null;
function speakWord(t,src){
  try{
    if(src){
      if(!mwAudio){mwAudio=new Audio();}
      mwAudio.pause();
      mwAudio.src=src.replace(/^/,'media/semi/');
      mwAudio.play();
      return;
    }
    if(!window.speechSynthesis)return;
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(String(t).replace(/\s*\(.*?\)/g,""));
    u.lang="en-US";u.rate=0.9;
    var vs=window.speechSynthesis.getVoices()||[];
    for(var i=0;i<vs.length;i++){if(/en[-_]US/i.test(vs[i].lang)&&/Google|Samantha|Microsoft|Natural/i.test(vs[i].name)){u.voice=vs[i];break}}
    window.speechSynthesis.speak(u);
  }catch(e){}
}

function wire(){
  document.querySelectorAll("[data-say]").forEach(function(b){
    b.onclick=function(e){e.stopPropagation();speakWord(b.getAttribute("data-say"),b.getAttribute("data-a"));};
  });
  document.querySelectorAll("[data-fav]").forEach(function(b){
    b.onclick=function(e){e.stopPropagation();
      var id=b.getAttribute("data-fav");
      if(FAV[id])delete FAV[id];else FAV[id]=1;
      lsSet("ma.fav",FAV);b.classList.toggle("on",!!FAV[id]);
    };
  });
  document.querySelectorAll("[data-favlec]").forEach(function(b){
    b.onclick=function(e){e.stopPropagation();
      var k=b.getAttribute("data-favlec");
      if(FAV[k])delete FAV[k];else FAV[k]=1;
      lsSet("ma.fav",FAV);
      document.querySelectorAll('[data-favlec="'+k+'"]').forEach(function(x){x.classList.toggle("on",!!FAV[k])});
    };
  });
  document.querySelectorAll("[data-menu]").forEach(function(b){
    b.onclick=function(e){e.stopPropagation();
      var id=b.getAttribute("data-menu"),c=courseById(id);
      openSheet([
        {icon:I.play,label:"افتح الكورس",run:function(){location.hash='#/c/'+id}},
        {icon:I.heart,label:FAV[id]?"شيلها من المفضلة":"ضيفها للمفضلة",run:function(){if(FAV[id])delete FAV[id];else FAV[id]=1;lsSet("ma.fav",FAV);coursesPage()}}
      ]);
    };
  });
  document.querySelectorAll("[data-menulec]").forEach(function(b){
    b.onclick=function(e){e.stopPropagation();
      var k=b.getAttribute("data-menulec"),parts=k.split(":"),cid=parts[0],ln=parts[1];
      var c=courseById(cid),l=null;
      if(c)c.lectures.forEach(function(x){if(String(x.n)===ln)l=x});
      if(!c||!l)return;
      openSheet([
        {icon:I.play,label:"افتح المحاضرة",run:function(){location.hash='#/c/'+cid+'/'+ln}},
        {icon:I.heart,label:FAV[k]?"شيلها من المفضلة":"ضيفها للمفضلة",run:function(){if(FAV[k])delete FAV[k];else FAV[k]=1;lsSet("ma.fav",FAV);coursePage(cid)}},
        {icon:I.check,label:isDone(c,l)?"شيل علامة الإنجاز":"علّمها خلصت",run:function(){if(DONE[k])delete DONE[k];else DONE[k]=1;lsSet("ma.done",DONE);coursePage(cid)}}
      ]);
    };
  });
  document.querySelectorAll(".maopt").forEach(function(b){
    b.onclick=function(){
      var q=b.closest(".maq");if(!q||q.classList.contains("done"))return;
      q.classList.add("done");
      var qi=q.getAttribute("data-q"),pick=+b.getAttribute("data-o");
      var hp=location.hash.split("/");
      var c=courseById(hp[2]||"semi");
      var ln=String(hp[3]||"").split("?")[0], l=null;
      if(c){c.lectures.forEach(function(x){if(String(x.n)===ln)l=x})}
      if(l&&l.content&&l.content.exam){
        var right=l.content.exam.qs[+qi].a;
        q.querySelectorAll(".maopt").forEach(function(x){
          var oi=+x.getAttribute("data-o");
          if(oi===right)x.classList.add("right");
          else if(oi===pick)x.classList.add("wrong");
        });
      }
      // أي إجابة = المحاضرة اتخلصت
      if(c&&l){DONE[key(c,l)]=1;lsSet("ma.done",DONE)}
    };
  });
}

/* ---------- action sheet ---------- */
function closeSheet(){var s=document.querySelector(".masheet");if(s)s.remove()}
function openSheet(items){
  closeSheet();
  var h='<div class="masheet" onclick="if(event.target===this)this.remove()"><div class="box">';
  items.forEach(function(it,i){h+='<button data-i="'+i+'">'+it.icon+it.label+'</button>'});
  h+='<button class="cancel" data-i="-1">إلغاء</button></div></div>';
  document.body.insertAdjacentHTML("beforeend",h);
  var sh=document.querySelector(".masheet");
  sh.querySelectorAll("button").forEach(function(b){
    b.onclick=function(){var i=+b.getAttribute("data-i");sh.remove();if(i>=0&&items[i].run)items[i].run()};
  });
}

/* ---------- bottom player ---------- */
function renderPlayer(c,l){
  var old=document.querySelector(".maplayer");if(old)old.remove();
  var lec=l||c.lectures[0]||null;
  var h='<div class="maplayer">';
  if(lec){
    h+='<div class="pline"><i style="width:0%"></i></div><div class="pbody">'
      +'<div class="pthumb'+(c.photo?' plogo':'')+'"><img src="'+esc(c.logo)+'" alt=""></div>'
      +'<div class="ptxt"><b>'+esc(lec.t)+'</b><small>'+esc(c.name)+(lec.d?' · '+esc(lec.d):'')+'</small></div>'
      +'<button class="maico fav'+(isFav({id:key(c,lec)})?' on':'')+'" data-favlec="'+key(c,lec)+'" aria-label="مفضلة">'+I.heart+'</button>'
      +'<button class="pplay" aria-label="تشغيل">'+I.play+'</button>'
      +'</div>';
  }else{
    h+='<div class="pbody"><div class="pthumb'+(c.photo?' plogo':'')+'"><img src="'+esc(c.logo)+'" alt=""></div><div class="pempty">مفيش محاضرات لسه</div></div>';
  }
  h+='</div>';
  document.body.insertAdjacentHTML("beforeend",h);
  var bar=document.querySelector(".maplayer");
  var pl=bar.querySelector(".pplay");
  if(pl)pl.onclick=function(e){e.stopPropagation();location.hash='#/c/'+c.id+'/'+lec.n};
  bar.addEventListener("click",function(e){
    if(e.target.closest("[data-favlec]")||e.target.closest(".pplay"))return;
    if(lec)location.hash='#/c/'+c.id+'/'+lec.n;
  });
  wire();
}

/* ---------- favorites page ---------- */
function favPage(){
  document.body.classList.add("ma-mode");
  document.title="المفضلة";
  var rows=[];
  DATA.courses.forEach(function(c){
    if(FAV[c.id])rows.push({c:c,t:c.name,s:c.tag,fav:'data-fav="'+c.id+'"',hash:'#/c/'+c.id});
    c.lectures.forEach(function(l){
      if(FAV[key(c,l)])rows.push({c:c,t:l.t,s:c.name+' · '+l.d,fav:'data-favlec="'+key(c,l)+'"',hash:'#/c/'+c.id+'/'+l.n});
    });
  });
  var h='<div class="ma malight"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/\'">'+I.back+'</button>'
    +'</div><div class="mawrap">'
    +'<div class="masec">المفضلة <span>'+ar(rows.length)+'</span></div>';
  if(!rows.length){
    h+='<div class="maempty"><span class="mvbigheart">'+I.heart+'</span><b>مفيش حاجة في المفضلة</b><p>دوس على القلب في أي مادة أو محاضرة وهتلاقيها هنا على طول.</p></div>';
  }else{
    h+='<div class="malist">';
    rows.forEach(function(r){
      h+='<div class="marow" onclick="location.hash=\''+r.hash+'\'">'
        +'<div class="mathumb'+(r.c.photo?' plogo':'')+'"><img src="'+esc(r.c.logo)+'" alt=""></div>'
        +'<div class="marowtxt"><b>'+esc(r.t)+'</b><small>'+esc(r.s)+'</small></div>'
        +'<div class="marowacts"><button class="maico fav on" '+r.fav+' aria-label="شيلها من المفضلة">'+I.heart+'</button></div>'
        +'</div>';
    });
    h+='</div>';
  }
  h+='</div></div>';
  app.innerHTML=h;
  wire();
  document.querySelectorAll("[data-fav],[data-favlec]").forEach(function(b){
    b.addEventListener("click",function(e){e.stopPropagation();setTimeout(favPage,10)});
  });
}

/* ---------- expose ---------- */
window.MA={coursesPage:coursesPage,coursePage:coursePage,lecturePage:lecturePage,favPage:favPage};
})();
