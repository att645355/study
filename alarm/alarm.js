(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var st={h:7,m:0,label:'',rep:'once',days:[]}, sel=null, nameT=null;
function pad(n){return (n<10?'0':'')+n}
function ar(s){return String(s).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function get(id){var l=window.Alarm.list();for(var i=0;i<l.length;i++)if(l[i].id===id)return l[i];return null}
function cur(){return sel?get(sel):null}

function load(){
  var l=window.Alarm.list();
  if(!l.length){sel=null;st={h:7,m:0,label:'',rep:'once',days:[]}}
  else{
    var s=null;try{s=localStorage.getItem('alarm.sel')}catch(e){}
    sel=(s&&l.some(function(a){return a.id===s}))?s:l[0].id;
    var a=get(sel);
    st={h:a.h,m:a.m,label:a.label||'',rep:a.rep||'once',days:(a.days||[]).slice()};
  }
  paint();
}
function commit(){
  if(!sel){
    sel=window.Alarm.add({h:st.h,m:st.m,label:st.label,rep:st.rep,days:st.days});
  }else{
    window.Alarm.update(sel,{h:st.h,m:st.m,label:st.label,rep:st.rep,days:st.days,on:true,missedAt:0});
  }
  try{localStorage.setItem('alarm.sel',sel)}catch(e){}
}

function paint(){
  var a=cur();
  $('bigTime').textContent=ar(st.h)+':'+ar(pad(st.m));
  $('tIn').value=pad(st.h)+':'+pad(st.m);
  if(document.activeElement!==$('lIn'))$('lIn').value=st.label;
  var rt=window.Alarm.repText({rep:st.rep,days:st.days});
  $('repLine').textContent=rt;
  $('repSub').textContent='';
  var ringing=window.Alarm.ringing();
  if(ringing){$('stopLbl').textContent='إيقاف';$('stopBtn').classList.remove('off')}
  else if(a&&a.on){$('stopLbl').textContent='إيقاف';$('stopBtn').classList.remove('off')}
  else{$('stopLbl').textContent='تشغيل';$('stopBtn').classList.add('off')}
  $('cnt').textContent=ar(window.Alarm.list().length);
  Array.prototype.forEach.call($('seg').children,function(b){b.classList.toggle('on',b.getAttribute('data-rep')===st.rep)});
  $('days').hidden=(st.rep!=='days');
  Array.prototype.forEach.call($('days').children,function(b){b.classList.toggle('on',st.days.indexOf(+b.getAttribute('data-d'))>=0)});
  if($('shAll').classList.contains('on'))paintList();
}
function paintList(){
  var l=window.Alarm.list().sort(function(x,y){return (x.h*60+x.m)-(y.h*60+y.m)});
  var box=$('list');
  if(!l.length){box.innerHTML='<div class="empty">مفيش منبهات لسه.</div>';return}
  box.innerHTML=l.map(function(a){
    var when=window.Alarm.whenText(a);
    var meta=a.on?('<em>'+ar(when)+' · '+ar(window.Alarm.fmt(a.h,a.m))+'</em>'):(a.missedAt?'<s>فات</s>':'مقفول');
    return '<div class="row'+(a.on?'':' off')+'" data-id="'+a.id+'">'
      +'<div class="rt">'+ar(window.Alarm.fmt(a.h,a.m))+'</div>'
      +'<div class="rm"><div class="rl">'+esc(a.label||'منبه')+'</div><div class="rs">'+esc(window.Alarm.repText(a))+' · '+meta+'</div></div>'
      +'<button class="sw'+(a.on?' on':'')+'" data-act="tg" aria-label="تشغيل/إيقاف"><i></i></button>'
      +'<button class="del" data-act="del" aria-label="مسح">✕</button></div>';
  }).join('');
}

/* الوقت */
$('tIn').addEventListener('change',function(){
  var v=this.value||'';if(!/^\d{1,2}:\d{2}$/.test(v))return;
  var p=v.split(':');st.h=+p[0];st.m=+p[1];
  window.Alarm.unlock();commit();paint();
});
/* الاسم */
$('lIn').addEventListener('input',function(){
  st.label=this.value;
  clearTimeout(nameT);
  nameT=setTimeout(function(){commit();$('repLine').textContent=window.Alarm.repText({rep:st.rep,days:st.days});$('cnt').textContent=ar(window.Alarm.list().length)},450);
});
/* التكرار */
$('repBtn').addEventListener('click',function(){$('shRep').classList.add('on')});
$('seg').addEventListener('click',function(e){
  var b=e.target.closest('button[data-rep]');if(!b)return;
  st.rep=b.getAttribute('data-rep');
  if(st.rep==='days'&&!st.days.length)st.days=[new Date().getDay()];
  window.Alarm.unlock();commit();paint();
});
$('days').addEventListener('click',function(e){
  var b=e.target.closest('button[data-d]');if(!b)return;
  var d=+b.getAttribute('data-d'),i=st.days.indexOf(d);
  if(i>=0)st.days.splice(i,1);else st.days.push(d);
  st.days.sort();
  if(!st.days.length)st.days=[new Date().getDay()];
  commit();paint();
});
/* إيقاف / تشغيل */
$('stopBtn').addEventListener('click',function(){
  if(window.Alarm.ringing()){window.Alarm.stop();paint();return}
  var a=cur();if(!a)return;
  window.Alarm.toggle(sel,!a.on);
  paint();if($('shAll').classList.contains('on'))paintList();
});
/* الشيتات */
$('allBtn').addEventListener('click',function(){paintList();$('shAll').classList.add('on')});
/* تجربة سريعة */
var tstT=null;
function testRun(sec){
  sec=window.Alarm.testIn(sec||10);
  var b=$('testBtn');b.classList.add('run');
  var end=Date.now()+sec*1000;
  if(tstT)clearInterval(tstT);
  tstT=setInterval(function(){
    var left=Math.max(0,Math.ceil((end-Date.now())/1000));
    if(left<=0){clearInterval(tstT);tstT=null;b.classList.remove('run');b.textContent='جرّب دلوقتي'}
    else b.textContent='هيرن بعد '+ar(left)+' ثانية';
  },250);
}
$('testBtn').addEventListener('click',function(){testRun(10)});
(function(){
  var q=new URLSearchParams(location.search),n=parseInt(q.get('in')||q.get('inSeconds')||'',10);
  if(n>0)setTimeout(function(){testRun(n)},300);
})();
document.addEventListener('click',function(e){
  var c=e.target.closest('[data-close]');
  if(c){$(c.getAttribute('data-close')).classList.remove('on');return}
  if(e.target.classList.contains('sh'))e.target.classList.remove('on');
});
$('newBtn').addEventListener('click',function(){
  var d=new Date(Date.now()+3600000);
  sel=window.Alarm.add({h:d.getHours(),m:0,label:'',rep:'once',days:[]});
  try{localStorage.setItem('alarm.sel',sel)}catch(e){}
  $('shAll').classList.remove('on');
  load();
});
$('list').addEventListener('click',function(e){
  var b=e.target.closest('button[data-act]'),row=e.target.closest('.row');
  if(!row)return;
  var id=row.getAttribute('data-id');
  if(b){
    if(b.getAttribute('data-act')==='del'){
      window.Alarm.remove(id);
      if(sel===id)sel=null;
      var l=window.Alarm.list();
      if(!l.length){sel=null;st={h:7,m:0,label:'',rep:'once',days:[]};paintList();paint();return}
      if(!sel)sel=l[0].id;
    }else{
      var a=get(id);window.Alarm.toggle(id,!a.on);
    }
    paintList();paint();return;
  }
  sel=id;try{localStorage.setItem('alarm.sel',id)}catch(_){}
  $('shAll').classList.remove('on');
  load();
});

window.addEventListener('alarms-changed',function(){
  if(!sel&&window.Alarm.list().length){load();return}
  var a=cur();
  if(!a&&sel){var l=window.Alarm.list();sel=l.length?l[0].id:null;if(sel)load();return}
  paint();
});
setInterval(function(){if(!document.hidden&&!$('shRep').classList.contains('on'))paint()},15000);
load();
})();
