var V='v393';
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  var u=(e.notification.data&&e.notification.data.url)||'./';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){var c=list[i];
      if(c.url.indexOf(self.location.origin)===0){c.focus();if(c.navigate)return c.navigate(u);return}
    }
    if(clients.openWindow)return clients.openWindow(u);
  }));
});
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  if(/^https:\/\/(cdn\.mp3quran\.net|everyayah\.com)$/.test(url.origin)){
    e.respondWith(caches.open('mus-audio-v1').then(function(c){return c.match(req).then(function(h){return h||fetch(req)})}).catch(function(){return fetch(req)}));
    return;
  }
  var isDoc=req.mode==='navigate';
  var isCore=/\/(data\.js|index\.html|ver\.txt|plan\.json|astro\.js)$/.test(url.pathname);
  if(!isDoc&&!isCore)return;
  e.respondWith((async function(){
    var c0=await caches.open(V);
    var cached=await c0.match(req);
    if(isDoc&&cached){
      fetch(req,{cache:'no-store'}).then(function(f){c0.put(req,f.clone())}).catch(function(){});
      return cached;
    }
    try{
      var fresh=await fetch(req,{cache:'no-store'});
      var c=await caches.open(V);
      c.put(req,fresh.clone());
      return fresh;
    }catch(err){
      var c2=await caches.open(V);
      var hit=await c2.match(req);
      if(hit)return hit;
      var idx=await c2.match('./index.html')||await c2.match('./');
      if(idx&&isDoc)return idx;
      if(isDoc)return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#0b0b0b;color:#e8e8e8;font-family:system-ui;padding:24px;text-align:center"><h2>النت فصل شوية</h2><p>افتح الصفحة تاني لما النت يرجع.</p><button onclick="location.reload()" style="padding:12px 20px;border-radius:12px;border:0;background:#c6ff4a;color:#0b1005;font-weight:800">إعادة تحميل</button>',{headers:{'Content-Type':'text/html; charset=utf-8'}});
      throw err;
    }
  })());
});
