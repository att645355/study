/* شاشة مقسومة لمادة أشباه الموصلات: ملف المحاضرة في نص، والشرح + السبورة في النص التاني.
   بيتحقن بعد كل رندر جوّه تبويب «الشرح» من غير ما نلمس قالب الكورسات. */
(function(){
  var DATA=null, pending=false;
  /* تسجيل المادة في قائمة الكورسات لو مش موجودة */
  function register(){
    if(typeof COURSES==='undefined') return false;
    if(!COURSES.semi){
      COURSES.semi={id:'semi',title:'أشباه الموصلات',desc:'مادة الجامعة من ملفات محاضراتك.',cover:'media/uni/semi/cover.jpg',
        logo:'media/uni/semi/logo.webp',views:'—',hidden:true,terms:[],summary:[],lessons:[],quiz:{},
        chapters:{},text:{},read:{},board:{},file:{},termsByLesson:{},ready:false};
    }
    return true;
  }
  function populate(j){
    if(!register()) return;
    var c=COURSES.semi;
    c.title=j.course.title; c.desc=j.course.desc; c.cover=j.course.cover; c.logo=j.course.logo;
    c.lessons=(j.lessons||[]).map(function(l){return {n:l.n,t:l.t,d:l.d||'',dur:l.dur||'—',ready:true,
      v:l.v||'',poster:l.poster||'',cc:l.cc||'',thumb:l.thumb||''}});
    c.text={};c.quiz={};c.chapters={};c.read={};c.board={};c.file={};c.termsByLesson={};
    (j.lessons||[]).forEach(function(l){
      c.text[l.n]={bullets:l.bullets||[],sum:l.sum||[]}; c.quiz[l.n]=l.quiz||[];
      c.chapters[l.n]=l.chapters||[]; c.read[l.n]=l.read||[]; c.board[l.n]=l.board||[];
      c.file[l.n]=l.file||[]; c.termsByLesson[l.n]=l.terms||[];
    });
    c.terms=(j.lessons||[]).reduce(function(a,l){return a.concat(l.terms||[])},[]);
    c.ready=true;
    if(typeof render==='function') render();
  }

  function load(cb){
    if(DATA) return cb(DATA);
    if(pending) return;
    pending=true;
    fetch('content/semi-l1.json',{cache:'no-store'}).then(function(r){return r.json()})
      .then(function(j){DATA=j;pending=false;populate(j);cb(j)})
      .catch(function(){pending=false});
  }
  function curLesson(){
    var m=(location.hash||'').match(/^#\/semi\/(\d+)/);
    return m?+m[1]:null;
  }
  function fig(vis){
    try{ return (window.renderFig?renderFig(vis):''); }catch(e){ return ''; }
  }
  function build(j,n){
    var L=null;
    (j.lessons||[]).forEach(function(x){ if(x.n===n) L=x; });
    if(!L||!L.file) return null;
    var box=document.createElement('div');
    box.className='split2'; box.id='semi-split';
    var left='<div class="sp-file"><div class="sp-lab">ملف المحاضرة</div>';
    (L.file||[]).forEach(function(f,i){
      left+='<div class="fsec" data-i="'+i+'"><h4><span class="n">'+ar(i+1)+'</span>'+f.h+'</h4>'+
        (f.en||[]).map(function(x){return '<p class="en">'+x+'</p>'}).join('')+'</div>';
    });
    left+='</div>';
    var right='<div class="sp-board"><div class="sp-lab">الشرح والسبورة</div>';
    (L.board||[]).forEach(function(b,i){
      var rd=((L.read||[])[i]||{}).p||[];
      right+='<div class="bsec" data-i="'+i+'"><h4><span class="n">'+ar(i+1)+'</span>'+b.h+'</h4>'+
        '<div class="bfig">'+fig(b.vis)+'</div>'+
        (b.notes||[]).map(function(x){return '<p class="bnote">'+x+'</p>'}).join('')+
        rd.map(function(x){return '<p class="bar2">'+x+'</p>'}).join('')+
        (b.formula?'<div class="bformula">'+b.formula+'</div>':'')+
        (b.photo?'<figure class="bphoto"><img src="'+b.photo.src+'" alt="" loading="lazy"><figcaption>'+(b.photo.cap||'')+'</figcaption></figure>':'')+
        (b.clip?'<div class="bclip" data-yt="'+b.clip.id+'"><span class="bplay">▶</span><div><b>'+b.clip.title+'</b><small>مقطع حقيقي من يوتيوب — دوس يتشغّل</small></div></div>':'')+
        '</div>';
    });
    right+='</div>';
    box.innerHTML=left+right;
    return box;
  }
  function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
  function wire(box){
    var fs=box.querySelectorAll('.fsec'), bs=box.querySelectorAll('.bsec');
    fs.forEach(function(x){x.onclick=function(){
      var i=x.getAttribute('data-i');
      fs.forEach(function(y){y.classList.toggle('on',y.getAttribute('data-i')===i)});
      bs.forEach(function(y){y.classList.toggle('on',y.getAttribute('data-i')===i)});
      var t=box.querySelector('.bsec[data-i="'+i+'"]'); if(t)t.scrollIntoView({block:'start',behavior:'smooth'});
    }});
    box.querySelectorAll('.bclip').forEach(function(c){c.onclick=function(){
      if(c.getAttribute('data-on'))return; c.setAttribute('data-on','1');
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+c.getAttribute('data-yt')+'?autoplay=1&rel=0';
      f.allow='accelerometer;autoplay;encrypted-media;picture-in-picture'; f.allowFullscreen=true;
      c.appendChild(f);
    }});
  }
  function inject(){
    var n=curLesson(); if(n===null) return;
    var pane=document.getElementById('p-vid'); if(!pane) return;
    if(pane.querySelector('#semi-split')) return;
    load(function(j){
      var box=build(j,n); if(!box) return;
      pane.insertBefore(box,pane.firstChild);
      wire(box);
    });
  }
  var t=null;
  function schedule(){ clearTimeout(t); t=setTimeout(inject,120); }
  document.addEventListener('DOMContentLoaded',function(){load(function(){});schedule();});
  load(function(){});
  window.addEventListener('hashchange',schedule);
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
})();
