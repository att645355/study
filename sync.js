/* مزامنة بيانات الموقع بين كل الأجهزة.
   localStorage أول (الصفحة بتفتح فورًا)، وبعدها سحب/دفع على Google Apps Script. */
(function(){
'use strict';
var EP='https://script.google.com/macros/s/AKfycbw-7oSIFptqc1CcGo6-PLiqZCDKZkj9yOG9gHpQ6HGc8IHxC5GlIoMvXMwtbwC-6U5o/exec';
var TOK='_1ZMcpn74OwJ7sqSYOSPNetBp9NYXvY0';
var META='__sync.meta', OFF='__sync.off', CAP=150000, TOTAL=380000;
var SKIP={'alarm.sel':1};
var rawSet=Storage.prototype.setItem, rawGet=Storage.prototype.getItem, rawRem=Storage.prototype.removeItem;
var meta={}, applying=false, timer=null, pending={}, t0=Date.now(), last=0, busy=false, seeded=false;

function readMeta(){try{meta=JSON.parse(rawGet.call(localStorage,META)||'{}')||{}}catch(e){meta={}}}
function saveMeta(){try{rawSet.call(localStorage,META,JSON.stringify(meta))}catch(e){}}
function off(){try{return rawGet.call(localStorage,OFF)==='1'}catch(e){return false}}
function skip(k){return !k||SKIP[k]===1||k.indexOf('__sync')===0}
readMeta();

Storage.prototype.setItem=function(k,v){rawSet.call(this,k,v);if(this===localStorage)touch(k)};
Storage.prototype.removeItem=function(k){rawRem.call(this,k);if(this===localStorage)touch(k)};

function touch(k){
  if(applying||skip(k)||off())return;
  meta[k]=Date.now(); saveMeta(); pending[k]=1;
  clearTimeout(timer); timer=setTimeout(flush,900);
}

function api(body){
  var url=EP, opt;
  if(body){opt={method:'POST',cache:'no-store',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}}
  else{url=EP+'?t='+encodeURIComponent(TOK)+'&op=get&x='+Date.now();opt={cache:'no-store'}}
  return fetch(url,opt).then(function(r){return r.json()});
}

function flush(){
  if(off()||busy)return;
  var keys=Object.keys(pending); if(!keys.length)return;
  pending={};
  var patch={},size=0;
  keys.sort(function(a,b){return (meta[b]||0)-(meta[a]||0)});
  keys.forEach(function(k){
    var v=rawGet.call(localStorage,k), t=meta[k]||Date.now();
    if(v!==null&&v.length>CAP)return;
    var add=v?v.length:12;
    if(size+add>TOTAL)return;
    size+=add; patch[k]={v:v,t:t};
  });
  if(!Object.keys(patch).length)return;
  busy=true;
  api({t:TOK,op:'set',patch:patch}).then(function(){busy=false}).catch(function(){
    busy=false;
    Object.keys(patch).forEach(function(k){pending[k]=1});
    clearTimeout(timer); timer=setTimeout(flush,6000);
  });
}

function apply(state){
  var changed=[];
  Object.keys(state||{}).forEach(function(k){
    if(skip(k))return;
    var r=state[k]; if(!r||typeof r!=='object')return;
    var t=+r.t||0;
    var local=null; try{local=rawGet.call(localStorage,k)}catch(e){}
    /* أول مرة الجهاز ده يشوف المفتاح: اللي على الجهاز بيكسب وبيروح للسيرفر
       (عشان بيانات موجودة قبل المزامنة متتمسحش) */
    if(meta[k]===undefined&&local!==null){ meta[k]=Date.now(); pending[k]=1; saveMeta(); return; }
    if(meta[k]!==undefined&&t<=meta[k])return;
    applying=true;
    try{ if(r.v===null)rawRem.call(localStorage,k); else rawSet.call(localStorage,k,String(r.v)) }catch(e){}
    applying=false;
    meta[k]=t; changed.push(k);
  });
  if(changed.length)saveMeta();
  return changed;
}

function afterApply(changed){
  if(!changed.length)return;
  if(changed.indexOf('alarms.v1')>=0){
    try{window.dispatchEvent(new StorageEvent('storage',{key:'alarms.v1',newValue:rawGet.call(localStorage,'alarms.v1')||''}))}catch(e){}
  }
  try{window.dispatchEvent(new CustomEvent('site-sync',{detail:{keys:changed}}))}catch(e){}
  var ae=document.activeElement;
  if(ae&&(ae.tagName==='INPUT'||ae.tagName==='TEXTAREA'))return;
  var m=document.querySelectorAll('video,audio');
  for(var i=0;i<m.length;i++){if(!m[i].paused&&!m[i].ended)return}
  if(Date.now()-t0<12000){
    try{ if(!sessionStorage.getItem('__sync.rl')){ sessionStorage.setItem('__sync.rl','1'); location.reload(); } }catch(e){}
  }
}

function pull(){
  if(off())return Promise.resolve([]);
  return api(null).then(function(j){
    if(!j||!j.ok)throw new Error((j&&j.error)||'bad');
    var st=j.state||{};
    var changed=apply(st);
    if(!seeded){
      seeded=true;
      var keys=[];
      try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(!skip(k))keys.push(k)}}catch(e){}
      keys.forEach(function(k){ if(!st[k]){ meta[k]=meta[k]||Date.now(); pending[k]=1 } });
      if(Object.keys(pending).length){saveMeta();clearTimeout(timer);timer=setTimeout(flush,400)}
    }
    last=Date.now();
    afterApply(changed);
    return changed;
  }).catch(function(){return []});
}

window.Sync={
  pull:pull, flush:flush,
  on:function(){try{rawRem.call(localStorage,OFF)}catch(e){}},
  off:function(){try{rawSet.call(localStorage,OFF,'1')}catch(e){}},
  last:function(){return last},
  meta:function(){return meta}
};

setInterval(function(){if(!document.hidden)pull()},25000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)pull()});
window.addEventListener('focus',function(){if(Date.now()-last>8000)pull()});
window.addEventListener('online',function(){pull()});
window.addEventListener('pagehide',function(){if(Object.keys(pending).length)flush()});
pull();
})();
