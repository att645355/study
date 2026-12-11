/* resume.js — يفتكر مكان كل فيديو ويرجّعه لنفس الثانية */
(function(){
  var PREFIX='resume:', SAVE_EVERY=5;
  var seen=new WeakMap();

  function key(v){
    var s=v.currentSrc||v.src||'';
    if(!s) return '';
    try{var u=new URL(s,location.href);return PREFIX+u.pathname;}catch(e){return PREFIX+s.split('?')[0];}
  }
  function fmt(t){
    t=Math.max(0,Math.floor(t));
    var m=Math.floor(t/60), sec=t%60;
    function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]});}
    return ar(m)+':'+ar(sec<10?'0'+sec:sec);
  }
  function read(v){var k=key(v);if(!k)return 0;var n=parseFloat(localStorage.getItem(k)||'0');return isFinite(n)?n:0;}
  function write(v,t){var k=key(v);if(!k)return;try{localStorage.setItem(k,String(Math.floor(t)));}catch(e){}}
  function clear(v){var k=key(v);if(!k)return;try{localStorage.removeItem(k);}catch(e){}}

  var SPKEY='resume:speed', SPEEDS=[0.5,0.75,1,1.25,1.5,2];
  function savedSpeed(){
    var r=parseFloat(localStorage.getItem(SPKEY)||'1');
    for(var i=0;i<SPEEDS.length;i++) if(Math.abs(SPEEDS[i]-r)<0.001) return r;
    return 1;
  }
  function arNum(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]});}
  function speedLabel(r){return arNum(String(r).replace('.',','))+'×';}
  function applySpeed(v,r){try{v.playbackRate=r;}catch(e){}}
  function setSpeed(v,r){
    try{localStorage.setItem(SPKEY,String(r));}catch(e){}
    var vs=document.querySelectorAll('video');
    for(var i=0;i<vs.length;i++) applySpeed(vs[i],r);
    document.querySelectorAll('.speed-pill').forEach(function(b){b.textContent=speedLabel(r);});
  }
  function speedFor(v){
    var st=seen.get(v);
    if(st&&st.spd) return st.spd;
    return null;
  }
  function showSpeed(v){
    var host=v.parentElement;
    if(!host) return;
    if(getComputedStyle(host).position==='static') host.style.position='relative';
    var st=seen.get(v)||{};seen.set(v,st);
    if(st.spd&&st.spd.isConnected){st.spd.textContent=speedLabel(savedSpeed());return;}
    var wrap=document.createElement('div');
    wrap.className='speed-wrap';
    wrap.setAttribute('dir','rtl');
    wrap.style.cssText='position:absolute;top:8px;right:8px;z-index:9;display:flex;flex-direction:column;align-items:flex-end;gap:6px';
    var menu=document.createElement('div');
    menu.style.cssText='display:none;background:rgba(17,20,15,.92);border-radius:12px;padding:4px;box-shadow:0 6px 18px #0005;flex-direction:column;gap:2px';
    SPEEDS.forEach(function(r){
      var b=document.createElement('button');
      b.type='button';b.textContent=speedLabel(r);
      b.style.cssText='border:0;background:transparent;color:#fff;font-family:inherit;font-size:12px;font-weight:800;padding:6px 14px;border-radius:8px;cursor:pointer;text-align:center';
      if(Math.abs(r-savedSpeed())<0.001) b.style.background='#5aa02c';
      b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();setSpeed(v,r);menu.style.display='none';});
      menu.appendChild(b);
    });
    var pill=document.createElement('button');
    pill.type='button';pill.className='speed-pill';pill.textContent=speedLabel(savedSpeed());
    pill.style.cssText='border:0;background:rgba(17,20,15,.86);color:#fff;font-family:inherit;font-size:12px;font-weight:800;'
      +'border-radius:999px;padding:5px 11px;cursor:pointer;box-shadow:0 4px 14px #0004';
    pill.addEventListener('click',function(ev){
      ev.preventDefault();ev.stopPropagation();
      menu.style.display=(menu.style.display==='flex')?'none':'flex';
    });
    wrap.appendChild(menu);wrap.appendChild(pill);
    host.appendChild(wrap);
    st.spd=pill;
  }
  function barFor(v){
    var box=seen.get(v);
    if(box&&box.bar&&box.bar.isConnected) return box.bar;
    return null;
  }
  function hideBar(v){var b=barFor(v);if(b)b.remove();}

  function showBar(v,t){
    var host=v.parentElement;
    if(!host) return;
    if(getComputedStyle(host).position==='static') host.style.position='relative';
    var b=barFor(v);
    if(!b){
      b=document.createElement('div');
      b.className='resume-bar';
      b.setAttribute('dir','rtl');
      b.style.cssText='position:absolute;top:8px;left:8px;z-index:9;display:flex;align-items:center;gap:6px;'
        +'background:rgba(17,20,15,.86);color:#fff;border-radius:999px;padding:5px 6px 5px 10px;'
        +'font-family:inherit;font-size:12px;font-weight:800;box-shadow:0 4px 14px #0004;max-width:calc(100% - 16px)';
      b.innerHTML='<span class="rt"></span><button type="button" style="border:0;background:#fff;color:#14170f;'
        +'border-radius:999px;padding:3px 9px;font-family:inherit;font-size:11px;font-weight:800;cursor:pointer">من الأول</button>';
      host.appendChild(b);
      b.querySelector('button').addEventListener('click',function(ev){
        ev.preventDefault();ev.stopPropagation();
        clear(v);try{v.currentTime=0;}catch(e){}
        b.remove();try{v.play();}catch(e){}
      });
      b.querySelector('.rt').addEventListener('click',function(ev){
        ev.preventDefault();ev.stopPropagation();
        try{v.play();}catch(e){}
        b.remove();
      });
    }
    b.querySelector('.rt').textContent='كمّل من '+fmt(t);
    b.style.display='flex';
  }

  function restore(v){
    var st=seen.get(v)||{};
    if(st.restored) return;
    st.restored=true;seen.set(v,st);
    var d=v.duration;
    if(!isFinite(d)||d<=0){return;}
    var t=read(v);
    if(t<=3||t>=d-5){ if(t>=d-5) clear(v); return; }
    try{v.currentTime=t;}catch(e){}
    st.saved=t;
    showBar(v,t);
  }

  function tick(v){
    var st=seen.get(v)||{};seen.set(v,st);
    var t=v.currentTime,d=v.duration;
    if(!isFinite(t))return;
    if(isFinite(d)&&d>0&&t>=d-5){clear(v);hideBar(v);return;}
    if(Math.abs(t-(st.saved||0))>=SAVE_EVERY){st.saved=t;write(v,t);}
  }

  function attach(v){
    var st=seen.get(v);
    if(st&&st.bound) return;
    st=st||{};st.bound=true;seen.set(v,st);
    v.addEventListener('loadedmetadata',function(){restore(v);});
    applySpeed(v,savedSpeed());showSpeed(v);
    if(v.readyState>=1) restore(v);
    v.addEventListener('timeupdate',function(){tick(v);});
    v.addEventListener('playing',function(){hideBar(v);});
    v.addEventListener('pause',function(){if(v.currentTime>0&&(!isFinite(v.duration)||v.currentTime<v.duration-5))write(v,v.currentTime);});
    v.addEventListener('ended',function(){clear(v);hideBar(v);});
  }

  function scan(){
    var vs=document.querySelectorAll('video');
    for(var i=0;i<vs.length;i++) attach(vs[i]);
  }

  function saveAll(){
    var vs=document.querySelectorAll('video');
    for(var i=0;i<vs.length;i++){
      var v=vs[i];
      if(!v.currentTime||!isFinite(v.currentTime))continue;
      if(isFinite(v.duration)&&v.duration>0&&v.currentTime>=v.duration-5){clear(v);continue;}
      write(v,v.currentTime);
    }
  }

  document.addEventListener('DOMContentLoaded',scan);
  window.addEventListener('load',scan);
  window.addEventListener('pagehide',saveAll);
  window.addEventListener('beforeunload',saveAll);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')saveAll();});
  document.addEventListener('play',function(e){if(e.target&&e.target.tagName==='VIDEO'){attach(e.target);applySpeed(e.target,savedSpeed());hideBar(e.target);}},true);
  try{new MutationObserver(function(){scan();}).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
  setInterval(scan,2000);
  if(document.readyState!=='loading')scan();
})();
