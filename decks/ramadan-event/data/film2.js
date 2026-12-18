/* Second film for this deck only (ticket 021). ../_film/film.js builds one player, in #film, from DECK.film.
   This file builds the same player from DECK.film2 at the top of the section named in film2.section, with the
   _film/film.css classes. Nothing plays until the visitor presses play; starting one film pauses the other. */
(function () {
  'use strict';
  var D = window.DECK, doc = document, F = D && D.film2;
  if (!F) return;
  var sec = doc.getElementById(F.section), wrap = sec && sec.querySelector('.wrap');
  if (!wrap) return;
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var size = (D.sizes || {})[F.poster], box = el('div', 'film-box rv-s in');
  if (size) box.style.setProperty('--fa', (size[0] / size[1]).toFixed(4));
  var poster = el('img'); poster.src = 'assets/' + F.poster + '.webp'; poster.alt = ''; poster.decoding = 'async'; poster.loading = 'lazy';
  var play = el('button', 'film-play'); play.type = 'button'; play.setAttribute('aria-label', 'Play with sound: ' + (F.title || D.title));
  var cap = el('span'); cap.appendChild(el('b', null, F.label || 'Play the film')); cap.appendChild(el('small', null, (F.length ? F.length + ' · ' : '') + 'with sound'));
  play.appendChild(el('i')); play.appendChild(cap);
  box.appendChild(poster); box.appendChild(play);
  play.addEventListener('click', function () {
    var v = el('video'); v.controls = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
    v.poster = poster.src; v.src = F.src; v.setAttribute('aria-label', F.title || D.title);
    box.removeChild(play); box.removeChild(poster); box.appendChild(v); box.classList.add('on');
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    v.focus({ preventScroll: true });
  });
  var meta = el('p', 'film-meta film-meta-2');
  var left = el('span'); left.appendChild(el('b', null, F.title || 'Film')); left.appendChild(doc.createTextNode(F.note || ''));
  meta.appendChild(left);
  if (F.length) { var right = el('span'); right.appendChild(el('b', null, 'Length')); right.appendChild(doc.createTextNode(F.length)); meta.appendChild(right); }
  wrap.insertBefore(meta, wrap.firstChild);
  wrap.insertBefore(box, meta);
  /* one film at a time */
  doc.addEventListener('play', function (e) {
    var t = e.target; if (!t || t.tagName !== 'VIDEO' || !t.controls) return;
    Array.prototype.forEach.call(doc.querySelectorAll('.film-box video'), function (v) { if (v !== t) v.pause(); });
  }, true);
})();
