var V='v209';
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
  var isDoc=req.mode==='navigate';
  var isCore=/\/(data\.js|index\.html|ver\.txt|reminders\.json|plan\.json)$/.test(url.pathname);
  if(!isDoc&&!isCore)return;
  e.respondWith((async function(){
    try{
      var fresh=await fetch(req,{cache:'no-store'});
      var c=await caches.open(V);
      c.put(req,fresh.clone());
      return fresh;
    }catch(err){
      var c2=await caches.open(V);
      var hit=await c2.match(req);
      if(hit)return hit;
      throw err;
    }
  })());
});
