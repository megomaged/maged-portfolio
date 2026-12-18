/* Venue screens chapter for the Banque Misr deck (ticket 025). Deck-local, classic script, runs after KIT.start().
   DECK.screens = { kv: { f, cap }, wide: [{ n, cap, a }], pair: [{ n, cap, a }], tower: { n, cap, a }, base }
   The deck lists a section { id: 'screens', type: 'wall', groups: [] }; the kit builds its heading and nav entry,
   this file fills it: the key visual large, then the screens as muted loops laid out as screens.
   A loop plays only while it is on screen. With reduced motion (html.calm) or ?static=1 the poster is shown instead
   and no video is loaded. */
(function () {
  'use strict';
  var D = window.DECK, doc = document, root = doc.documentElement;
  var S = D && D.screens, sec = doc.getElementById('screens');
  if (!S || !sec) return;
  var wrap = sec.querySelector('.wrap'); if (!wrap) return;
  var STILL = root.classList.contains('static') || root.classList.contains('calm') || !('IntersectionObserver' in window);
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  var io = STILL ? null : new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target.querySelector('video'); if (!v) return;
      if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    });
  }, { threshold: 0.25 });

  function screen(it, cls) {
    var fig = el('figure', 'scr ' + (cls || '')), box = el('div', 'tile scr-box');
    box.style.setProperty('--a', it.a);
    var poster = S.base + it.n + '.jpg';
    if (STILL) {
      var im = el('img'); im.src = poster; im.alt = it.cap + ' screen'; im.loading = 'lazy'; im.decoding = 'async';
      box.appendChild(im);
    } else {
      var v = el('video');
      v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('loop', ''); v.setAttribute('playsinline', '');
      v.preload = 'none'; v.poster = poster; v.src = S.base + it.n + '.mp4';
      v.setAttribute('aria-label', it.cap + ' screen, silent loop');
      v.addEventListener('playing', function () { box.classList.add('playing'); });
      v.addEventListener('pause', function () { box.classList.remove('playing'); });
      box.appendChild(v); box.appendChild(el('i', 'live'));
      io.observe(box);
    }
    fig.appendChild(box); fig.appendChild(el('figcaption', null, it.cap));
    return fig;
  }

  if (S.kv) {
    var kv = el('figure', 'scr scr-kv'), kbox = el('div', 'tile scr-box'), size = (D.sizes || {})[S.kv.f];
    if (size) kbox.style.setProperty('--a', (size[0] / size[1]).toFixed(4));
    var kim = el('img'); kim.src = 'assets/' + S.kv.f + '.webp'; kim.alt = S.kv.alt || S.kv.cap; kim.loading = 'lazy'; kim.decoding = 'async';
    kbox.appendChild(kim); kv.appendChild(kbox); kv.appendChild(el('figcaption', null, S.kv.cap));
    wrap.appendChild(kv);
  }
  var grid = el('div', 'scr-grid');
  (S.wide || []).forEach(function (it) { grid.appendChild(screen(it, 'scr-wide')); });
  if (S.pair) {
    var pair = el('div', 'scr-pair');
    S.pair.forEach(function (it) { pair.appendChild(screen(it)); });
    grid.appendChild(pair);
  }
  if (S.tower) grid.appendChild(screen(S.tower, 'scr-tower'));
  wrap.appendChild(grid);
  root.setAttribute('data-screens', STILL ? 'still' : 'loops');
})();
