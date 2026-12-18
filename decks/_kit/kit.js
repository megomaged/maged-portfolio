/* Campaign deck kit — one engine for every campaign presentation (ticket 013). Classic script, no build step.
   Generalised from decks/campaign/js/app.js + sections.js. Every word and every file name comes from window.DECK
   (the deck's own data/campaign.js); this file holds no campaign content.

   DECK = {
     slug, title, brand, kind, year,
     theme: { bg, bg2, ink, accent, accentHi, accentText, onAccent, glow2, light },
     line: { ar | en }, subAr, sub,
     hero: { bg: [file…], blur } | { lock: 'NN' (looping mp4 + poster) },
     chips: [[bold, text]…],
     idea: { mean, lead, steps: [{ l, t, hot }], facts: [{ b, t }], factsNote, backdrop },
     sections: [{ id, label, type: 'rail' | 'wall', title: [plain, bold], note, backdrop,
                  items (rail) | groups: [{ h, n, per, items }] (wall) }],
     close: { note, backdrop }, credit: { role, team }, next: { slug, title },
     overview: { industry, scope, challenge, decision, execution, evidence, decisionLabel }   // optional, see overview.js
                                        // (My role is read from credit.role),
     sizes: { file: [w, h] }            // from the asset build, used for aspect ratios
   }
   item = { f: 'file' (assets/file.webp) | v: 'NN' (assets/NN.mp4 + NN.poster.webp), cap, chip } */
var KIT = (function () {
  'use strict';
  var D = window.DECK, doc = document, root = doc.documentElement;
  var STATIC = root.classList.contains('static');
  var CALM = root.classList.contains('calm');

  /* ---------- theme ---------- */
  (function () {
    var t = D.theme || {}, map = { bg: '--bg', bg2: '--bg-2', ink: '--ink', accent: '--accent', accentHi: '--accent-hi', onAccent: '--on-accent', glow2: '--glow-2', accentText: '--accent-text' };
    for (var k in map) if (t[k]) root.style.setProperty(map[k], t[k]);
    if (t.light) root.classList.add('light');
    var m = doc.querySelector('meta[name="theme-color"]'); if (m && t.bg) m.setAttribute('content', t.bg);
  })();

  /* ---------- helpers ---------- */
  function h(tag, attrs, kids) {
    var el = doc.createElement(tag), k;
    if (attrs) for (k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'on') { for (var e in v) el.addEventListener(e, v[e]); }
      else if (k === 'ar') { el.setAttribute('dir', 'rtl'); el.setAttribute('lang', 'ar'); el.classList.add('ar'); }
      else el.setAttribute(k, v === true ? '' : v);
    }
    if (kids != null) {
      if (!Array.isArray(kids)) kids = [kids];
      for (var i = 0; i < kids.length; i++) {
        var c = kids[i];
        if (c == null || c === false) continue;
        el.appendChild(typeof c === 'object' ? c : doc.createTextNode(String(c)));
      }
    }
    return el;
  }
  function qs(s, r) { return (r || doc).querySelector(s); }
  function qsa(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function file(name) { return 'assets/' + name + '.webp'; }
  function img(src, alt, eager) { return h('img', { src: src, alt: alt || '', loading: eager ? 'eager' : 'lazy', decoding: 'async', draggable: 'false' }); }
  function ratio(it) { var s = D.sizes[it.f || (it.v + '.mp4')]; return s ? s[0] / s[1] : 1.5; }
  function eyebrow(n, label, cls) { return h('p', { class: 'eyebrow rv' + (cls ? ' ' + cls : '') }, [n, h('i', { text: '—' }), label]); }
  function titleKids(t) { return t ? [t[0], t[1] ? h('b', { text: t[1] }) : null] : null; }
  function backdrop(name) { var im = img(file(name), ''); im.setAttribute('data-speed', '0.1'); return h('div', { class: 'backdrop' }, im); }
  function lineEl(tag, cls) {
    var L = D.line;
    return L.ar ? h(tag, { class: cls + (L.ar.length > 18 ? ' xlong' : L.ar.length > 11 ? ' long' : ''), ar: true, text: L.ar }) : h(tag, { class: cls + ' latin', text: L.en });
  }

  /* ---------- reveal ---------- */
  var io = null;
  function reveal(scope) {
    var els = qsa('.rv,.rv-s', scope);
    if (STATIC || CALM || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { if (!e.classList.contains('in')) io.observe(e); });
  }

  /* ---------- frame loop: smoothed scroll, parallax, pointer ---------- */
  var px = [], roots = [], rootBox = [], frameFns = [];
  var sy = 0, ty = 0, mx = 0, my = 0, tmx = 0, tmy = 0, vh = innerHeight, vw = innerWidth, dirty = true;
  var motion = !(STATIC || CALM);
  function pxScan() {
    px = []; roots = [];
    qsa('[data-speed],[data-depth]').forEach(function (el) {
      var r = el.closest('section'), ri = roots.indexOf(r);
      if (ri < 0) { roots.push(r); ri = roots.length - 1; }
      px.push({ el: el, ri: ri, speed: parseFloat(el.getAttribute('data-speed')) || 0, depth: parseFloat(el.getAttribute('data-depth')) || 0 });
    });
    measure();
  }
  function measure() {
    vh = innerHeight; vw = innerWidth;
    var y0 = window.pageYOffset;
    rootBox = roots.map(function (r) { var b = r.getBoundingClientRect(); return { top: b.top + y0, h: b.height }; });
    dirty = true;
  }
  function onFrame(fn) { frameFns.push(fn); }
  function frame() {
    ty = window.pageYOffset;
    var d = ty - sy, dm = Math.abs(tmx - mx) + Math.abs(tmy - my);
    if (Math.abs(d) > 0.2 || dm > 0.002 || dirty) {
      sy = Math.abs(d) < 0.2 ? ty : sy + d * 0.14;
      mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
      dirty = false;
      if (motion) {
        var k = vw < 861 ? 0.45 : 1, i, it, b, p;
        for (i = 0; i < px.length; i++) {
          it = px[i]; b = rootBox[it.ri];
          if (!b || b.top - sy > vh * 1.6 || b.top + b.h - sy < -vh * 0.6) continue;
          p = (b.top - sy + b.h / 2 - vh / 2) / vh;
          /* vertical only: nothing may leave the page sideways */
          it.el.style.transform = 'translate3d(0,' + (-p * vh * it.speed * k + my * it.depth * 14 * k).toFixed(1) + 'px,0)';
        }
      }
      for (var f = 0; f < frameFns.length; f++) frameFns[f](sy, vh, vw);
      navTick();
    }
    requestAnimationFrame(frame);
  }

  /* ---------- nav: numbered chapters ---------- */
  var secs = [], links = [], dots = [], navNow, navBar, curSec = -1;
  function buildNav() {
    var box = qs('#nav-links'), dbox = qs('#dots');
    navNow = qs('#nav-now'); navBar = qs('#nav-bar');
    secs = qsa('main > section[data-label]');   /* the executive overview has no label: it is part of the opening, not a chapter */
    secs.forEach(function (s, i) {
      var label = s.getAttribute('data-label');
      var a = h('a', { href: '#' + s.id }, [h('small', { text: pad2(i + 1) }), label]);
      box.appendChild(a); links.push(a);
      var d = h('a', { href: '#' + s.id, title: label });
      dbox.appendChild(d); dots.push(d);
    });
  }
  function navTick() {
    var y = window.pageYOffset + shiftY, max = Math.max(1, qs('#main').offsetHeight - vh);
    navBar.style.transform = 'scaleX(' + clamp(y / max, 0, 1).toFixed(4) + ')';
    var cur = 0;
    for (var i = 0; i < secs.length; i++) { if (secs[i].getBoundingClientRect().top <= vh * 0.42) cur = i; }
    if (cur !== curSec) {
      curSec = cur;
      links.forEach(function (a, j) { a.classList.toggle('on', j === cur); });
      dots.forEach(function (a, j) { a.classList.toggle('on', j === cur); });
      navNow.textContent = pad2(cur + 1) + ' · ' + secs[cur].getAttribute('data-label');
    }
  }

  /* ---------- lightbox ---------- */
  var openOv = null, lastFocus = null, lbItems = [], lbI = 0;
  function ovOpen(el) {
    lastFocus = doc.activeElement;
    el.classList.add('open'); void el.offsetWidth; el.classList.add('show'); openOv = el;
    var x = qs('.ov-x', el); if (x) x.focus({ preventScroll: true });
  }
  function ovClose() {
    if (!openOv) return;
    var el = openOv; openOv = null;
    el.classList.remove('show');
    setTimeout(function () { el.classList.remove('open'); }, STATIC ? 0 : 450);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function lbShow(i) {
    lbI = (i + lbItems.length) % lbItems.length;
    var it = lbItems[lbI];
    qs('#lb-img').src = it.src; qs('#lb-img').alt = it.cap || '';
    qs('#lb-n').textContent = pad2(lbI + 1) + ' / ' + pad2(lbItems.length);
    qs('#lb-t').textContent = it.cap || '';
    var one = lbItems.length < 2;
    qs('#lb-prev').hidden = one; qs('#lb-next').hidden = one;
  }
  function lightbox(items, i) { lbItems = items; lbShow(i || 0); ovOpen(qs('#lb')); }
  function lbBtn(el, items, i) { el.addEventListener('click', function () { lightbox(items, i); }); return el; }
  function keys(e) {
    if (e.key === 'Escape') { if (openOv) { ovClose(); e.preventDefault(); } return; }
    if (openOv) {
      if (e.key === 'ArrowRight') { lbShow(lbI + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { lbShow(lbI - 1); e.preventDefault(); }
    }
  }

  /* ---------- looping clips: play only while on screen ---------- */
  function loopVideo(name, holder, label) {
    var v = h('video', { muted: true, loop: true, playsinline: true, preload: 'none', poster: 'assets/' + name + '.poster.webp', src: 'assets/' + name + '.mp4', 'aria-label': label || '' });
    v.muted = true;
    v.addEventListener('playing', function () { holder.classList.add('playing'); });
    v.addEventListener('pause', function () { holder.classList.remove('playing'); });
    if (!STATIC && !CALM && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
        });
      }, { threshold: 0.25 }).observe(holder);
    }
    return v;
  }

  /* ---------- 1 hero ---------- */
  function hero(s) {
    var H = D.hero || {}, mid = [h('p', { class: 'eyebrow rv' }, [D.brand, h('i', { text: '—' }), D.kind])];
    if (H.bg) {
      var bg = h('div', { class: 'hero-bg' + (H.blur ? ' blur' : ''), 'data-speed': '0.3' });
      var scenes = H.bg.map(function (name, i) {
        var im = h('img', { alt: '', decoding: 'async', class: i === 0 ? 'on' : '' });
        if (i === 0) im.src = file(name); else im.setAttribute('data-src', file(name));
        bg.appendChild(im); return im;
      });
      s.appendChild(bg);
      s.appendChild(h('div', { class: 'hero-shade' }));
      if (!STATIC && !CALM && scenes.length > 1) {
        var cur = 0;
        window.addEventListener('load', function () {
          setTimeout(function () { scenes.forEach(function (im) { var d = im.getAttribute('data-src'); if (d) im.src = d; }); }, 900);
          setInterval(function () {
            if (doc.hidden || window.pageYOffset > innerHeight) return;
            var nx = (cur + 1) % scenes.length;
            if (!scenes[nx].complete || !scenes[nx].naturalWidth) return;
            scenes[cur].classList.remove('on'); scenes[nx].classList.add('on'); cur = nx;
          }, 5200);
        });
      }
    }
    s.appendChild(h('div', { class: 'hero-orbs' }, [h('i'), h('i'), h('i')]));
    if (H.lock) {
      /* the campaign's own animated lockup carries the line; the typed line stays for screen readers */
      var box = h('div', { class: 'hero-lock rv-s', style: '--d:.15s' });
      box.appendChild(loopVideo(H.lock, box, (D.line.ar || D.line.en)));
      mid.push(box, lineEl('h1', 'sr'));
    } else {
      mid.push(h('div', { class: 'rv-s', style: '--d:.15s' }, lineEl('h1', 'hero-title')));
    }
    if (D.subAr) mid.push(h('p', { class: 'hero-subar rv', style: '--d:.3s', ar: true, text: D.subAr }));
    mid.push(h('p', { class: 'hero-sub rv', style: '--d:.38s', text: D.sub }));
    mid.push(h('div', { class: 'hero-chips' }, (D.chips || []).map(function (c, i) {
      return h('span', { class: 'chip rv', style: '--d:' + (0.5 + i * 0.07) + 's' }, c[1] ? [h('b', { text: c[0] }), c[1]] : h('b', { text: c[0] }));
    })));
    s.appendChild(h('div', { class: 'hero-mid' }, mid));
    s.appendChild(h('a', { class: 'cue', href: overviewOn() ? '#overview' : '#idea' }, ['Scroll', h('i')]));
  }

  /* ---------- 1b executive overview (optional: DECK.overview + ../_kit/overview.js; ticket 018) ---------- */
  function overviewOn() { return !!(D.overview && window.EXEC_OVERVIEW); }
  function overview(main) {
    var o = {}, k;
    for (k in D.overview) o[k] = D.overview[k];
    o.role = window.EXEC_OVERVIEW.role(D.credit.role);   /* My role is the deck's own credit, never a second copy of it */
    o.next = '#idea';
    main.appendChild(window.EXEC_OVERVIEW(o));
  }

  /* ---------- 2 idea ---------- */
  function idea(s, n) {
    var I = D.idea;
    if (I.backdrop) s.appendChild(backdrop(I.backdrop));
    var kids = [eyebrow(n, 'The idea', 'c'), h('div', { class: 'rv-s' }, lineEl('h2', 'idea-slogan'))];
    if (I.mean) kids.push(h('p', { class: 'idea-mean rv', style: '--d:.2s', text: I.mean }));
    kids.push(h('p', { class: 'idea-lead rv', style: '--d:.1s', text: I.lead }));
    var how = [h('div', { class: 'idea-steps', style: '--n:' + I.steps.length }, I.steps.map(function (st, i) {
      return h('div', { class: 'step glass rv' + (st.hot ? ' hot' : ''), style: '--d:' + (i * 0.1) + 's' }, [
        h('div', { class: 'step-top' }, [h('span', { class: 'step-n', text: pad2(i + 1) }), h('span', { class: 'step-l', text: st.l })]),
        h('p', { text: st.t })]);
    }))];
    if (I.facts) how.push(h('div', { class: 'facts', style: '--n:' + I.facts.length }, I.facts.map(function (f, i) {
      return h('div', { class: 'fact rv', style: '--d:' + (i * 0.08) + 's' }, [h('b', { text: f.b }), h('span', { text: f.t }), I.factsNote ? h('small', { text: I.factsNote }) : null]);
    })));
    kids.push(h('div', { class: 'idea-how' }, how));
    s.appendChild(h('div', { class: 'wrap' }, kids));
  }

  /* ---------- 3 rail ---------- */
  function rail(s, sec, n) {
    var items = sec.items.map(function (it) { return { src: file(it.f), cap: it.cap }; });
    var tall = sec.items.every(function (it) { return ratio(it) < 0.9; });
    var count = h('b', { text: '01' });
    var track = h('div', { class: 'rail-track' + (tall ? ' tall' : '') }, sec.items.map(function (it, i) {
      var b = h('button', { type: 'button', 'aria-label': 'Open ' + sec.label.toLowerCase() + ' ' + (i + 1) }, img(file(it.f), it.cap));
      lbBtn(b, items, i);
      return h('div', { class: 'slide', style: '--a:' + ratio(it).toFixed(4) }, [b, h('div', { class: 'slide-cap' }, [h('span', { class: 'n', text: pad2(i + 1) }), h('span', { class: 't', text: it.cap })])]);
    }));
    var head = h('div', { class: 'sec-head' }, [
      h('div', null, [eyebrow(n, sec.label), h('h2', { class: 'sec-title rv', style: '--d:.08s' }, titleKids(sec.title))]),
      h('div', { class: 'rail-count rv' }, [count, ' / ' + pad2(sec.items.length)])]);
    var wrap = h('div', { class: 'rail', style: '--len:' + Math.max(2.4, 1 + sec.items.length * 0.62).toFixed(2) }, h('div', { class: 'rail-pin' }, [head, track]));
    s.appendChild(wrap);
    var last = -1;
    onFrame(function (y, vh, vw) {
      if (STATIC || vw < 861) return;
      var b = wrap.getBoundingClientRect();
      if (b.bottom < 0 || b.top > vh) return;
      var p = clamp(-b.top / Math.max(1, b.height - vh), 0, 1);
      var max = Math.max(0, track.scrollWidth - vw);
      track.style.transform = 'translate3d(' + (-max * p).toFixed(1) + 'px,0,0)';
      var i = Math.min(sec.items.length - 1, Math.round(p * (sec.items.length - 1)));
      if (i !== last) { last = i; count.textContent = pad2(i + 1); }
    });
  }

  /* ---------- 4 wall: justified rows ---------- */
  var walls = [];
  function tile(it, stills, d) {
    var a = ratio(it).toFixed(4), el;
    if (it.v) {
      el = h('div', { class: 'tile rv-s', style: '--a:' + a + ';--d:' + d + 's' });
      el.appendChild(loopVideo(it.v, el, it.cap));
      el.appendChild(h('i', { class: 'live' }));
    } else {
      var idx = stills.map(function (x) { return x.src; }).indexOf(file(it.f));
      el = lbBtn(h('button', { class: 'tile rv', type: 'button', style: '--a:' + a + ';--d:' + d + 's', 'aria-label': it.cap }, img(file(it.f), it.cap)), stills, idx);
    }
    if (it.chip) el.appendChild(h('span', { class: 'chip sm', text: it.chip }));
    return el;
  }
  function layoutGroup(g) {
    var small = innerWidth < 761, target = small ? Math.min(g.per || 3.2, g.perSmall || 1.7) : (g.per || 3.2);
    var rows = [], row = [], sum = 0;
    g.items.forEach(function (it) {
      var a = ratio(it);
      /* a wide strip takes a row of its own */
      if (row.length && sum + a > target * 1.3) { rows.push(row); row = []; sum = 0; }
      row.push(it); sum += a;
      if (sum >= target * 0.86) { rows.push(row); row = []; sum = 0; }
    });
    if (row.length) rows.push(row);
    g.box.textContent = '';
    rows.forEach(function (r) {
      var s = r.reduce(function (t, it) { return t + ratio(it); }, 0);
      var short = s < target * 0.62;
      g.box.appendChild(h('div', { class: 'jrow' + (short ? ' short' : ''), style: short ? '--rh:' + (small ? 190 : 400) + 'px' : null }, r.map(function (it, i) { return tile(it, g.stills, (i * 0.06).toFixed(2)); })));
    });
    g.small = small;
  }
  function wall(s, sec, n) {
    if (sec.backdrop) s.appendChild(backdrop(sec.backdrop));
    s.appendChild(h('div', { class: 'sec-head' }, [eyebrow(n, sec.label), h('h2', { class: 'sec-title rv', style: '--d:.08s' }, titleKids(sec.title)),
      sec.note ? h('p', { class: 'sec-note rv', style: '--d:.16s', text: sec.note }) : null]));
    var kids = [];
    sec.groups.forEach(function (g) {
      if (g.h) kids.push(h('div', { class: 'sub-head rv' }, [h('h3', { text: g.h }), h('span', { text: g.n || '' })]));
      g.box = h('div', { class: 'jwall' });
      g.stills = g.items.filter(function (it) { return it.f; }).map(function (it) { return { src: file(it.f), cap: it.cap }; });
      layoutGroup(g); walls.push(g); kids.push(g.box);
    });
    s.appendChild(h('div', { class: 'wrap' }, kids));
  }

  /* ---------- 5 close ---------- */
  function close(s) {
    var C = D.close || {};
    if (C.backdrop) s.appendChild(backdrop(C.backdrop));
    s.appendChild(h('div', { class: 'close-in' }, [
      h('p', { class: 'eyebrow rv' }, [D.brand, h('i', { text: '—' }), D.title + ' · ' + D.year]),
      h('div', { class: 'rv-s' }, lineEl('h2', 'close-line')),
      C.note ? h('p', { class: 'close-note rv', style: '--d:.12s', text: C.note }) : null,
      h('div', { class: 'credit glass rv', style: '--d:.2s' }, [h('small', { text: 'Credit' }), h('p', { text: D.credit.role }), h('span', { text: D.credit.team })]),
      h('div', { class: 'close-go rv', style: '--d:.3s' }, [
        h('a', { class: 'btn solid', href: '../../#/work/s/campaigns' }, ['←', 'Back to Work']),
        D.next ? h('a', { class: 'btn', href: '../' + D.next.slug + '/index.html' }, [h('small', { text: 'Next campaign' }), D.next.title, '→']) : null])
    ]));
  }

  /* static mode (screenshots): the document is shifted up instead of scrolled */
  var shiftY = 0;
  function jump() {
    var id = location.hash.replace('#', ''), el = id && doc.getElementById(id), main = qs('#main');
    if (!el) return;
    if (STATIC) {
      shiftY = Math.round(el.getBoundingClientRect().top - main.getBoundingClientRect().top);
      main.style.marginTop = (-shiftY) + 'px'; root.style.overflow = 'hidden'; window.scrollTo(0, 0);
    } else window.scrollTo(0, Math.round(el.getBoundingClientRect().top + window.pageYOffset));
    sy = window.pageYOffset; dirty = true;
  }

  function start() {
    doc.title = D.title + ' — Campaign';
    qs('#nav-brand').appendChild(h('i'));
    qs('#nav-brand').appendChild(doc.createTextNode(D.title + ' '));
    qs('#nav-brand').appendChild(h('span', { text: 'Campaign · ' + D.year }));
    var main = qs('#main'), n = 0;
    function sec(id, label, cls) { var s = h('section', { id: id, class: cls, 'data-label': label }); main.appendChild(s); return s; }
    hero(sec('hero', 'Open', 'hero'));
    if (overviewOn()) overview(main);
    idea(sec('idea', 'Idea', 'sec idea'), pad2(++n));
    D.sections.forEach(function (x) {
      if (x.type === 'rail') rail(sec(x.id, x.label, 'rail-sec'), x, pad2(++n));
      else wall(sec(x.id, x.label, 'sec wall'), x, pad2(++n));
    });
    close(sec('close', 'Close', 'close'));
    buildNav(); reveal(doc); pxScan();
    root.setAttribute('data-counts', 'sections:' + qsa('main > section').length + ';slides:' + qsa('.slide').length + ';tiles:' + qsa('.tile').length + ';videos:' + qsa('video').length);
    qs('#lb-x').addEventListener('click', ovClose);
    qs('#lb-prev').addEventListener('click', function () { lbShow(lbI - 1); });
    qs('#lb-next').addEventListener('click', function () { lbShow(lbI + 1); });
    qs('#lb').addEventListener('click', function (e) { if (e.target === qs('#lb')) ovClose(); });
    doc.addEventListener('keydown', keys);
    window.addEventListener('resize', function () {
      var small = innerWidth < 761;
      walls.forEach(function (g) { if (g.small !== small) { layoutGroup(g); reveal(g.box); } });
      if (STATIC) jump(); measure();
    });
    window.addEventListener('load', function () { measure(); if (STATIC) jump(); });
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(doc.body);
    if (motion) window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      tmx = (e.clientX / vw - 0.5) * 2; tmy = (e.clientY / vh - 0.5) * 2;
    }, { passive: true });
    if (STATIC) {
      qsa('img[loading=lazy]').forEach(function (im) { im.loading = 'eager'; });
      jump(); setTimeout(jump, 400); setTimeout(jump, 1500);
    }
    sy = window.pageYOffset;
    requestAnimationFrame(frame);
  }
  return { start: start };
})();
