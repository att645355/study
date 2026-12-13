/* media-src.js — يوجّه ملفات الفيديو الكبيرة للينكات المستضافة على GitHub Releases
   مع رجوع تلقائي للملف المحلي لو اللينك فشل. الخريطة في assets/media-map.json */
(function () {
  var map = null;
  var base = '';
  try {
    var me = document.currentScript || document.querySelector('script[src*="media-src.js"]');
    if (me) base = me.src.replace(/media-src\.js.*$/, '');
  } catch (e) {}

  function keyOf(u) {
    if (!u) return '';
    var s = String(u).trim();
    if (!s || s.indexOf('data:') === 0 || s.indexOf('blob:') === 0) return '';
    s = s.replace(/^https?:\/\/[^/]+\//, '');
    s = s.replace(/^\.?\//, '');
    s = s.split('?')[0].split('#')[0];
    return s;
  }

  function rewrite(el) {
    if (!map || !el || !el.getAttribute) return;
    var attr = el.tagName === 'SOURCE' || el.tagName === 'TRACK' ? 'src' : 'src';
    var cur = el.getAttribute(attr);
    if (!cur) return;
    if (cur.indexOf('releases/download') !== -1) return;
    var k = keyOf(cur);
    var remote = map[k];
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
