/* كورسات الكلية: تسجيل المادة + صفحة قائمة المواد + محتوى الشرح (ملف المحاضرة + السبورة) */
(function(){
  var DATA=null, pending=false;

  function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function fig(vis){ try{ return window.renderFig?renderFig(vis):''; }catch(e){ return ''; } }

  function register(){
    if(typeof COURSES==='undefined') return false;
    if(!COURSES.semi){
      COURSES.semi={id:'semi',title:'أشباه الموصلات',desc:'',cover:'media/uni/semi/cover.jpg',
        logo:'media/uni/semi/logo.webp',views:'—',hidden:true,terms:[],summary:[],lessons:[],quiz:{},
        chapters:{},text:{},read:{},board:{},file:{},termsByLesson:{},ready:false};
    }
    return true;
  }

  function buildRead(L){
    var out=[];
    (L.file||[]).forEach(function(f,i){
      var b=(L.board||[])[i]||{};
      var rd=((L.read||[])[i]||{}).p||[];
      var p=[];
      if((f.en||[]).length){
        p.push('<span class="fquote" dir="ltr">'+(f.en||[]).map(esc).join('<br>')+'</span>');
      }
      if(b.vis){ p.push('<span class="bfig">'+fig(b.vis)+'</span>'); }
      (b.notes||[]).forEach(function(n){ p.push('<span class="bnote">'+n+'</span>'); });
      rd.forEach(function(x){ p.push(x); });
      if(b.formula){ p.push('<span class="bformula" dir="ltr">'+esc(b.formula)+'</span>'); }
      if(b.photo){ p.push('<span class="bphoto"><img src="'+b.photo.src+'" alt="" loading="lazy"><small>'+esc(b.photo.cap||'')+'</small></span>'); }
      if(b.clip){ p.push('<span class="bclip" data-yt="'+b.clip.id+'"><b>▶ '+esc(b.clip.title)+'</b><small>مقطع حقيقي من يوتيوب — دوس يتشغّل</small></span>'); }
      out.push({h:f.h,p:p,src:'ملف المحاضرة — '+(L.chapter||'')});
    });
    return out;
  }

  function populate(j){
    if(!register()) return;
    var c=COURSES.semi;
    c.title=j.course.title; c.desc=j.course.desc; c.cover=j.course.cover; c.logo=j.course.logo;
    c.lessons=(j.lessons||[]).map(function(l){return {n:l.n,t:l.t,d:l.d||'',dur:l.dur||'—',ready:true,
      v:l.v||'',poster:l.poster||'',cc:l.cc||'',thumb:l.thumb||''}});
    c.text={};c.quiz={};c.chapters={};c.read={};c.termsByLesson={};
    (j.lessons||[]).forEach(function(l){
      c.text[l.n]={bullets:l.bullets||[],sum:l.sum||[]};
      c.quiz[l.n]=l.quiz||[];
      c.chapters[l.n]=l.chapters||[];
      c.read[l.n]=buildRead(l);
      c.termsByLesson[l.n]=l.terms||[];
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

  /* صفحة قائمة مواد الكلية */
  function uniHub(){
    if((location.hash||'')!=='#/uni') return;
    var app=document.getElementById('app'); if(!app) return;
    if(app.querySelector('#unihub')) return;
    var done=0,tot=0;
    try{ var st=JSON.parse(localStorage.getItem('study_courses_v1')||'{}').semi||{lessons:{}};
      tot=(COURSES.semi&&COURSES.semi.lessons||[]).length;
      done=Object.keys(st.lessons||{}).length; }catch(e){}
    app.innerHTML='<div class="hub" id="unihub">'+
      '<div style="display:flex;align-items:center;gap:12px;margin:6px 4px 14px">'+
        '<img src="media/uni/uni-logo.webp" alt="" style="width:74px;height:auto;flex:none">'+
        '<div><b style="display:block;font-size:17px">كورسات الكلية</b>'+
        '<span style="display:block;font-size:12px;color:#7b8172">مواد الجامعة من ملفات محاضراتك — اختر المادة</span></div></div>'+
      '<div class="chub">'+
        '<a class="cc" href="#/semi"><div class="cimg" style="display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 20%,#1d2a0c,#0b0b0b 70%)">'+
          '<img src="media/uni/semi/logo.webp" alt=""></div>'+
          '<div class="cbody"><h3>أشباه الموصلات</h3><p>'+ar(tot||11)+' فيديو · ملف المحاضرة + السبورة</p>'+
          '<div class="cbar"><i style="width:'+(tot?Math.round(done/tot*100):0)+'%"></i></div>'+
          '<div style="font-size:11.5px;color:#7b8172">'+ar(done)+' من '+ar(tot)+' دروس مكتملة</div>'+
          '<div class="cfoot"><span class="btn wide">افتح المادة</span></div></div></a>'+
      '</div></div>';
    var hdr=document.querySelector('header.top'); if(hdr) hdr.style.display='none';
  }

  var t=null;
  function schedule(){ clearTimeout(t); t=setTimeout(function(){ uniHub(); },120); }
  document.addEventListener('DOMContentLoaded',function(){load(function(){});schedule();});
  load(function(){});
  window.addEventListener('hashchange',schedule);
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
})();
