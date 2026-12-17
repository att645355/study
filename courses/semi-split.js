/* كورسات الكلية: تسجيل المادة + صفحة قائمة المواد + محتوى الشرح (ملف المحاضرة + السبورة) */
(function(){
  var BUILD='20261217M'; /* نفس رقم نسخة index.html */
  var DATA=null, pending=false;

  function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function fig(vis){ try{ return window.renderFig?renderFig(vis):''; }catch(e){ return ''; } }

  function register(){
    if(typeof COURSES==='undefined') return false;
    if(!COURSES.semi){
      COURSES.semi={id:'semi',title:'أشباه الموصلات',desc:'',cover:'media/uni/semi/cover.jpg',
        logo:'media/uni/semi/logo.webp',views:'—',hidden:true,uni:true,terms:[],summary:[],lessons:[],quiz:{},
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
    var q='?v='+BUILD;
    c.title=j.course.title; c.desc=j.course.desc;
    c.cover=j.course.cover?(j.course.cover+q):''; c.logo=j.course.logo?(j.course.logo+q):'';
    c.lessons=(j.lessons||[]).map(function(l){return {n:l.n,t:l.t,d:l.d||'',dur:l.dur||'—',ready:true,
      v:l.v?(l.v+q):'',poster:l.poster?(l.poster+q):'',cc:l.cc?(l.cc+q):'',thumb:l.thumb?(l.thumb+q):''}});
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
    fetch('content/semi-l1.json?v='+BUILD,{cache:'no-store'}).then(function(r){return r.json()})
      .then(function(j){DATA=j;pending=false;populate(j);cb(j)})
      .catch(function(){pending=false});
  }

  document.addEventListener('DOMContentLoaded',function(){load(function(){});});
  load(function(){});
})();
