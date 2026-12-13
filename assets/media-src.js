/* media-src.js — يوجّه ملفات الفيديو الكبيرة للينكات المستضافة على GitHub Releases
   مع رجوع تلقائي للملف المحلي لو اللينك فشل. الخريطة في assets/media-map.json */
(function () {
  var map = null;
  var base = '';
  try {
    var me = document.currentScript || document.querySelector('script[src*="media-src.js"]');
    if (me) base = me.src.replace(/media-src\.js.*$/, '');
  } catch (e) {}

  function rootPath() {
    // base = .../study/assets/  → site root path = /study/
    try { return new URL(base, location.href).pathname.replace(/assets\/$/, ''); } catch (e) { return '/'; }
  }

  function keyOf(u) {
    if (!u) return '';
    var s = String(u).trim();
    if (!s || s.indexOf('data:') === 0 || s.indexOf('blob:') === 0) return '';
    var path;
    try { path = new URL(s, location.href).pathname; } catch (e) { path = s; }
    var root = rootPath();
    if (root && path.indexOf(root) === 0) path = path.slice(root.length);
    path = path.replace(/^\/+/, '');
    try { path = decodeURIComponent(path); } catch (e) {}
    return path;
  }

  function lookup(k) {
    if (!map || !k) return '';
    if (map[k]) return map[k];
    // احتياطي: لو المسار مكتوب نسبةً لمجلد فرعي، نطابق باللاحقة لو النتيجة وحيدة
    var hit = '', count = 0;
    for (var key in map) {
      if (key.slice(-(k.length + 1)) === '/' + k || key === k) { hit = map[key]; count++; }
    }
    return count === 1 ? hit : '';
  }

  function rewrite(el) {
    if (!map || !el || !el.getAttribute) return;
    var attr = el.tagName === 'SOURCE' || el.tagName === 'TRACK' ? 'src' : 'src';
    var cur = el.getAttribute(attr);
    if (!cur) return;
    if (cur.indexOf('releases/download') !== -1) return;
    var k = keyOf(cur);
    var remote = lookup(k);
    if (!remote) return;
    el.setAttribute('data-local-src', cur);
    el.setAttribute(attr, remote);
    el.addEventListener('error', function () {
      var local = el.getAttribute('data-local-src');
      if (local && el.getAttribute(attr) !== local) {
        el.setAttribute(attr, local);
        var v = el.closest ? el.closest('video') : null;
        if (v && v.load) v.load();
      }
    }, { once: true });
  }

  function scan(root) {
    if (!map || !root) return;
    if (root.querySelectorAll) {
      var els = root.querySelectorAll('video, video source, track');
      for (var i = 0; i < els.length; i++) rewrite(els[i]);
    }
    if (root.tagName === 'VIDEO' || root.tagName === 'SOURCE' || root.tagName === 'TRACK') rewrite(root);
  }

  function start() {
    fetch(base + 'media-map.json', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (m) {
        map = m || null;
        if (!map) return;
        scan(document);
        var mo = new MutationObserver(function (muts) {
          for (var i = 0; i < muts.length; i++) {
            var added = muts[i].addedNodes;
            for (var j = 0; j < added.length; j++) {
              if (added[j].nodeType === 1) scan(added[j]);
            }
          }
        });
        if (document.body) mo.observe(document.body, { childList: true, subtree: true });
        document.addEventListener('click', function () { setTimeout(function () { scan(document); }, 60); }, true);
        window.addEventListener('hashchange', function () { setTimeout(function () { scan(document); }, 60); });
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
