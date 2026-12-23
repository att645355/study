/* مزامنة بيانات الموقع بين أجهزة أحمودي.
   التخزين المحلي أول (الصفحة بتفتح فورًا)، وبعدها سحب/دفع للسحابة.
   السحابة مقفولة بكود سري بيتكتب مرة واحدة على كل جهاز (مش موجود في الكود العلني). */
(function(){
'use strict';
var EP='https://script.google.com/macros/s/AKfycbw-7oSIFptqc1CcGo6-PLiqZCDKZkj9yOG9gHpQ6HGc8IHxC5GlIoMvXMwtbwC-6U5o/exec';
var META='__sync.meta', OFF='__sync.off', KEYK='sync.key', CAP=150000, TOTAL=380000;
var SKIP={'alarm.sel':1};
var rawSet=Storage.prototype.setItem, rawGet=Storage.prototype.getItem, rawRem=Storage.prototype.removeItem;
var meta={}, applying=false, timer=null, pending={}, t0=Date.now(), last=0, busy=false, seeded=false, bad=false;

function readMeta(){try{meta=JSON.parse(rawGet.call(localStorage,META)||'{}')||{}}catch(e){meta={}}}
function saveMeta(){try{rawSet.call(localStorage,META,JSON.stringify(meta))}catch(e){}}
function off(){try{return rawGet.call(localStorage,OFF)==='1'}catch(e){return false}}
function skip(k){return !k||SKIP[k]===1||k.indexOf('__sync')===0||k===KEYK}
function key(){try{return rawGet.call(localStorage,KEYK)||''}catch(e){return ''}}
readMeta();

Storage.prototype.setItem=function(k,v){rawSet.call(this,k,v);if(this===localStorage)touch(k)};
Storage.prototype.removeItem=function(k){rawRem.call(this,k);if(this===localStorage)touch(k)};

function touch(k){
  if(applying||skip(k)||off()||!key())return;
  meta[k]=Date.now(); saveMeta(); pending[k]=1;
  clearTimeout(timer); timer=setTimeout(flush,900);
}

function api(body){
  var url=EP, opt;
  if(body){opt={method:'POST',cache:'no-store',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}}
  else{url=EP+'?k='+encodeURIComponent(key())+'&op=get&x='+Date.now();opt={cache:'no-store'}}
  return fetch(url,opt).then(function(r){return r.json()});
}

function flush(){
  if(off()||busy||!key())return;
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
  api({k:key(),op:'set',patch:patch}).then(function(j){
    busy=false;
    if(j&&j.ok){bad=false;return}
    if(j&&j.error==='locked'){bad=true;showBar()}
    Object.keys(patch).forEach(function(k){pending[k]=1});
    clearTimeout(timer); timer=setTimeout(flush,6000);
  }).catch(function(){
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
  if(off()||!key())return Promise.resolve([]);
  return api(null).then(function(j){
    if(!j||!j.ok){
      if(j&&j.error==='locked'){bad=true;showBar()}
      throw new Error((j&&j.error)||'bad');
    }
    bad=false;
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

/* ---- واجهة إدخال الكود (بتظهر مرة واحدة على كل جهاز) ---- */
var bar=null, modal=null;
function css(){return 'position:fixed;top:0;left:0;right:0;z-index:9998;display:flex;align-items:center;justify-content:center;gap:10px;'
  +'background:#131313;border-bottom:1px solid #2b2b2b;padding:9px 12px;color:#e9e9e9;white-space:nowrap;'
  +'font:600 12.5px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.45)'}
function showBar(){
  if(modal||!document.body)return;
  if(bar){try{bar.firstChild.textContent=(bad?'كود المزامنة مش مقبول':'المزامنة محتاجة الكود')}catch(e){};return}
  bar=document.createElement('div');
  bar.setAttribute('dir','rtl');
  bar.style.cssText=css();
  bar.innerHTML='<span>'+(bad?'كود المزامنة مش مقبول':'المزامنة محتاجة الكود')+'</span>'
    +'<button type="button" style="border:0;border-radius:999px;background:#c6ff4a;color:#0b1005;font:800 12.5px/1 system-ui,sans-serif;padding:8px 12px;white-space:nowrap;flex:0 0 auto">دخل الكود</button>';
  bar.querySelector('button').onclick=openModal;
  document.body.appendChild(bar);
  try{document.documentElement.style.setProperty('--synch','48px')}catch(e){}
}
function hideBar(){if(bar&&bar.parentNode)bar.parentNode.removeChild(bar);bar=null;try{document.documentElement.style.removeProperty('--synch')}catch(e){}}
function openModal(){
  if(modal)return;
  hideBar();
  modal=document.createElement('div');
  modal.setAttribute('dir','rtl');
  modal.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center';
  modal.innerHTML='<div style="width:100%;max-width:460px;background:#151515;border:1px solid #2b2b2b;border-radius:20px 20px 0 0;padding:18px 18px 22px;color:#eaeaea;font-family:system-ui,-apple-system,sans-serif">'
    +'<div style="font:800 16px/1.3 system-ui,sans-serif;margin-bottom:6px">كود المزامنة</div>'
    +'<div style="font:500 13px/1.5 system-ui,sans-serif;color:#9a9a9a;margin-bottom:14px">اكتب الكود مرة واحدة على كل جهاز، وبعدها بياناتك بتتزامن لوحدها.</div>'
    +'<input id="syncKeyIn" type="text" inputmode="latin" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="الكود" '
    +'style="width:100%;box-sizing:border-box;background:#0d0d0d;border:1px solid #333;border-radius:12px;padding:13px 14px;color:#fff;font:600 16px/1 ui-monospace,monospace;direction:ltr;text-align:center">'
    +'<div style="display:flex;gap:10px;margin-top:14px">'
    +'<button type="button" id="syncKeySave" style="flex:1;border:0;border-radius:14px;background:#c6ff4a;color:#0b1005;font:800 15px/1 system-ui,sans-serif;padding:15px">حفظ</button>'
    +'<button type="button" id="syncKeyLater" style="border:1px solid #333;border-radius:14px;background:#1b1b1b;color:#ddd;font:700 15px/1 system-ui,sans-serif;padding:15px 18px">بعدين</button>'
    +'</div></div>';
  document.body.appendChild(modal);
  var inp=modal.querySelector('#syncKeyIn');
  try{inp.value=key()}catch(e){}
  setTimeout(function(){try{inp.focus()}catch(e){}},150);
  modal.querySelector('#syncKeyLater').onclick=function(){closeModal();};
  modal.querySelector('#syncKeySave').onclick=function(){
    var v=(inp.value||'').trim().toLowerCase();
    if(!v)return;
    try{rawSet.call(localStorage,KEYK,v)}catch(e){}
    closeModal(); bad=false; seeded=false; pull();
  };
  inp.addEventListener('keydown',function(e){if(e.key==='Enter')modal.querySelector('#syncKeySave').click()});
  modal.addEventListener('click',function(e){if(e.target===modal)closeModal()});
}
function closeModal(){if(modal&&modal.parentNode)modal.parentNode.removeChild(modal);modal=null}

window.Sync={
  pull:pull, flush:flush,
  key:key,
  setKey:function(v){try{rawSet.call(localStorage,KEYK,String(v||'').trim().toLowerCase())}catch(e){};seeded=false;return pull()},
  clearKey:function(){try{rawRem.call(localStorage,KEYK)}catch(e){}},
  open:openModal,
  last:function(){return last},
  meta:function(){return meta}
};

setInterval(function(){if(!document.hidden)pull()},25000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)pull()});
window.addEventListener('focus',function(){if(Date.now()-last>8000)pull()});
window.addEventListener('online',function(){pull()});
window.addEventListener('pagehide',function(){if(Object.keys(pending).length)flush()});

if(!key())showBar(); else pull();
})();
