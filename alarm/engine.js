/* محرك المنبه: تخزين + جدولة + صوت Web Audio + إشعار + شاشة رنين
   مشترك: بيتحمّل في قسم المنبه وفي الصفحة الرئيسية عشان يرن وانت بتذاكر. */
(function(){
'use strict';
var KEY='alarms.v1';
var BASE=(function(){try{var s=document.currentScript&&document.currentScript.src||'';return s.replace(/alarm\/engine\.js.*$/,'')}catch(e){return './'}})();
var DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function pad(n){return (n<10?'0':'')+n}
function fmt(h,m){return pad(h)+':'+pad(m)}
function ar(s){return String(s).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
function arTime(h,m){return ar(h)+':'+ar(pad(m))}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function read(){try{var a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
function write(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
var list=read();

/* ---------- الحساب ---------- */
function nextAt(a,from){
  from=from||new Date();
  var h=+a.h||0,m=+a.m||0,i,d;
  for(i=0;i<9;i++){
    d=new Date(from.getFullYear(),from.getMonth(),from.getDate()+i,h,m,0,0);
    if(d.getTime()<=from.getTime()+800)continue;
    if(a.rep==='days'&&(a.days||[]).indexOf(d.getDay())<0)continue;
    return d.getTime();
  }
  return 0;
}
function repText(a){
  if(a.rep==='daily')return 'كل يوم';
  if(a.rep==='days'){
    var ds=(a.days||[]).slice().sort(function(x,y){return x-y});
    if(!ds.length)return 'أيام محددة';
    if(ds.length===7)return 'كل يوم';
    return ds.map(function(d){return DAYS[d]}).join(' · ');
  }
  return 'مرة واحدة';
}
function whenText(a){
  var t=nextAt(a,new Date());if(!t)return '';
  var d=new Date(t),now=new Date();
  var diff=Math.round((t-Date.now())/60000);
  if(diff<2)return 'بعد لحظات';
  if(diff<60)return 'بعد '+diff+' دقيقة';
  if(d.toDateString()===now.toDateString())return 'النهاردة';
  var tm=new Date(now.getTime()+86400000);
  if(d.toDateString()===tm.toDateString())return 'بكرة';
  return DAYS[d.getDay()];
}
function nextText(a){
  var t=nextAt(a,new Date());if(!t)return '';
  var d=new Date(t),hm=fmt(d.getHours(),d.getMinutes());
  return whenText(a)+' · '+hm;
}

/* ---------- الصوت ---------- */
var ctx=null,ringT=null,vibT=null,cur=null;
function audio(){
  if(!ctx){try{var A=window.AudioContext||window.webkitAudioContext;if(A)ctx=new A()}catch(e){}}
  if(ctx&&ctx.state==='suspended'){try{ctx.resume()}catch(e){}}
  return ctx;
}
function tone(f,t0,dur,vol,type){
  var c=ctx;if(!c)return;
  var o=c.createOscillator(),g=c.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  g.gain.setValueAtTime(0,t0);
  g.gain.linearRampToValueAtTime(vol,t0+0.02);
  g.gain.setValueAtTime(vol,t0+dur-0.06);
  g.gain.linearRampToValueAtTime(0,t0+dur);
  o.connect(g);g.connect(c.destination);
  o.start(t0);o.stop(t0+dur+0.03);
}
function burst(){
  var c=audio();if(!c)return;
  if(c.state==='suspended'){try{c.resume()}catch(e){}}
  var t=c.currentTime+0.03;
  tone(880,t,0.19,0.55);tone(1320,t,0.19,0.18,'triangle');
  tone(660,t+0.24,0.19,0.55);tone(990,t+0.24,0.19,0.18,'triangle');
}
function startSound(){
  burst();
  if(ringT)clearInterval(ringT);
  ringT=setInterval(burst,1150);
  if(navigator.vibrate){
    try{navigator.vibrate([420,180,420,900])}catch(e){}
    if(vibT)clearInterval(vibT);
    vibT=setInterval(function(){try{navigator.vibrate([420,180,420,900])}catch(e){}},2000);
  }
}
function stopSound(){
  if(ringT){clearInterval(ringT);ringT=null}
  if(vibT){clearInterval(vibT);vibT=null}
  if(navigator.vibrate){try{navigator.vibrate(0)}catch(e){}}
}

/* ---------- شاشة الرنين ---------- */
var CSS='#alarmRing{position:fixed;inset:0;z-index:99999;display:none;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 26px) 22px calc(env(safe-area-inset-bottom,0px) + 22px);background:#000;color:#fff;font-family:-apple-system,system-ui,"SF Arabic","Noto Sans Arabic",Tahoma,Arial,sans-serif;text-align:center;direction:rtl}'
 +'#alarmRing.on{display:flex}'
 +'#alarmRing *{font-family:inherit}'
 +'#alarmRing .atop{display:flex;align-items:center;gap:7px;color:#8e8e93;font-size:14.5px;font-weight:600}'
 +'#alarmRing .atop svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;animation:apulse 1.6s ease-in-out infinite}'
 +'@keyframes apulse{0%,100%{opacity:1}50%{opacity:.35}}'
 +'#alarmRing .amid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;width:100%;min-height:0}'
 +'#alarmRing .atime{font-family:"Noto Sans Arabic","SF Arabic",-apple-system,system-ui,Tahoma,Arial,sans-serif;font-size:clamp(64px,23vw,104px);font-weight:700;line-height:.95;letter-spacing:-1.5px;direction:ltr;font-variant-numeric:tabular-nums}'
 +'#alarmRing .alab{font-size:22px;font-weight:700;color:#fff;max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
 +'#alarmRing .anote{font-size:13.5px;color:#8e8e93}'
 +'#alarmRing .abtns{width:100%;max-width:420px;display:flex;flex-direction:column;gap:12px}'
 +'#alarmRing button{width:100%;border:0;border-radius:999px;font-family:inherit;cursor:pointer}'
 +'#alarmRing .asnz{background:#ff9f0a;color:#fff;font-size:19px;font-weight:700;padding:19px 16px}'
 +'#alarmRing .astop{position:relative;background:#1c1c1e;color:#fff;font-size:18px;font-weight:700;padding:17px 16px;display:flex;align-items:center;justify-content:center}'
 +'#alarmRing .astop i{position:absolute;left:9px;top:50%;transform:translateY(-50%);width:46px;height:46px;border-radius:13px;background:#fff;box-shadow:0 0 0 5px rgba(255,255,255,.10)}'
 +'#alarmRing button:active{transform:scale(.99)}'
 +'@media(min-width:760px){#alarmRing .atime{font-size:clamp(84px,12vw,132px)}}';
function injectCss(){
  if(document.getElementById('alarmCss'))return;
  var s=document.createElement('style');s.id='alarmCss';s.textContent=CSS;
  (document.head||document.documentElement).appendChild(s);
}
function showRing(a){
  injectCss();
  var el=document.getElementById('alarmRing');
  if(!el){el=document.createElement('div');el.id='alarmRing';document.body.appendChild(el)}
  el.innerHTML='<div class="atop"><svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M5 3.5 2.5 6"/><path d="M19 3.5 21.5 6"/></svg><span>المؤقت</span></div>'
   +'<div class="amid"><div class="atime">'+arTime(a.h,a.m)+'</div>'
   +'<div class="alab">'+esc(a.label||'منبه')+'</div>'
   +'<div class="anote">'+(a.rep==='once'?'مرة واحدة':repText(a))+'</div></div>'
   +'<div class="abtns"><button class="asnz" type="button">غفوة ٥ دقايق</button><button class="astop" type="button"><span>إيقاف</span><i></i></button></div>';
  el.classList.add('on');
  el.querySelector('.astop').onclick=function(){stop()};
  el.querySelector('.asnz').onclick=function(){snooze()};
}
function hideRing(){var el=document.getElementById('alarmRing');if(el)el.classList.remove('on')}

/* ---------- إشعار المتصفح ---------- */
function notify(a){
  try{
    if(!('Notification' in window)||Notification.permission!=='granted')return;
    var n=new Notification('المنبه بيرن · '+fmt(a.h,a.m),{body:(a.label||'منبه')+' · '+repText(a),tag:'alarm-'+a.id,requireInteraction:true,icon:BASE+'images/icon-192.png',badge:BASE+'images/icon-192.png',data:{url:BASE+'alarm/'}});
    n.onclick=function(){try{window.focus()}catch(e){}try{n.close()}catch(e){}};
  }catch(e){}
}

/* ---------- الإطلاق ---------- */
function idxOf(id){for(var i=0;i<list.length;i++)if(list[i].id===id)return i;return -1}
function save(){write(list);try{window.dispatchEvent(new CustomEvent('alarms-changed'))}catch(e){}}
function fire(a){
  cur=a;audio();startSound();showRing(a);notify(a);
  var i=idxOf(a.id);
  if(i>=0){
    if(list[i].rep==='once'){list[i].on=false;list[i].due=0;list[i].firedAt=Date.now()}
    else{list[i].due=nextAt(list[i],new Date(Date.now()+2000))}
    save();
  }
}
function stop(){
  stopSound();hideRing();cur=null;
}
function snooze(){
  stopSound();hideRing();
  if(cur){
    var i=idxOf(cur.id);
    if(i>=0){
      var a=list[i];
      a.on=true;a.due=Date.now()+5*60000;a.snoozedAt=Date.now();
      if(a.rep==='once'){a.snoozeFromOnce=true}
      save();
    }
  }
  cur=null;
}

/* ---------- تجربة سريعة ---------- */
var testT=null,testEnd=0;
function testIn(sec){
  sec=Math.max(1,Math.min(900,+sec||10));
  audio();
  if(testT){clearTimeout(testT);testT=null}
  var d=new Date(Date.now()+sec*1000);
  var a={id:'__test',h:d.getHours(),m:d.getMinutes(),label:'تجربة',rep:'once',days:[]};
  testEnd=Date.now()+sec*1000;
  testT=setTimeout(function(){testT=null;testEnd=0;fire(a)},sec*1000);
  return sec;
}
function testLeft(){return testT?Math.max(0,Math.ceil((testEnd-Date.now())/1000)):0}

/* ---------- الحلقة ---------- */
function tick(){
  var now=Date.now(),changed=false;
  for(var i=0;i<list.length;i++){
    var a=list[i];
    if(!a.on)continue;
    if(!a.due){a.due=nextAt(a,new Date());changed=true}
    if(!a.due)continue;
    if(now>=a.due){
      if(now-a.due<=120000){ if(!cur)fire(a) }
      else{
        if(a.rep==='once'){a.on=false;a.due=0;a.missedAt=now}
        else{a.due=nextAt(a,new Date(now))}
        changed=true;
      }
    }
  }
  if(changed)save();
}
setInterval(tick,1000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)tick()});
window.addEventListener('focus',tick);
window.addEventListener('storage',function(e){if(e.key===KEY){list=read();try{window.dispatchEvent(new CustomEvent('alarms-changed'))}catch(_){}}});
document.addEventListener('pointerdown',function(){audio()},{passive:true});

/* ---------- API ---------- */
window.Alarm={
  list:function(){return list.map(function(a){return JSON.parse(JSON.stringify(a))})},
  add:function(o){
    var a={id:'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),h:+o.h,m:+o.m,label:(o.label||'').trim(),rep:o.rep||'once',days:(o.days||[]).slice().sort(),on:true,due:0,created:Date.now()};
    a.due=nextAt(a,new Date());
    list.push(a);save();return a.id;
  },
  update:function(id,p){
    var i=idxOf(id);if(i<0)return;
    for(var k in p)if(p.hasOwnProperty(k))list[i][k]=p[k];
    if(list[i].on)list[i].due=nextAt(list[i],new Date());
    save();
  },
  remove:function(id){var i=idxOf(id);if(i<0)return;list.splice(i,1);save()},
  toggle:function(id,on){
    var i=idxOf(id);if(i<0)return;
    list[i].on=!!on;list[i].due=on?nextAt(list[i],new Date()):0;
    if(!on){list[i].missedAt=0}
    save();
  },
  stop:stop,snooze:snooze,
  unlock:function(){audio();if(ctx&&ctx.state==='suspended'){try{ctx.resume()}catch(e){}}return ctx?ctx.state:'none'},
  test:function(){audio();burst();setTimeout(burst,320);setTimeout(burst,640)},
  nextAt:function(a){return nextAt(a,new Date())},
  nextText:nextText,whenText:whenText,repText:repText,fmt:fmt,DAYS:DAYS,
  ringing:function(){return cur?{id:cur.id,label:cur.label,h:cur.h,m:cur.m}:null},
  __fire:function(id){var i=idxOf(id);if(i>=0)fire(list[i])},
  testIn:testIn,testLeft:testLeft
};
})();
