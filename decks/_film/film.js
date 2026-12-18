/* Film section for the deck kit (ticket 014). Classic script, runs after KIT.start().
   DECK.film = { src, poster: 'NN' (assets/NN.webp), length: '2:10', label, note }
   The deck lists a section { id: 'film', type: 'wall', groups: [] }; the kit builds its heading and nav entry,
   this file puts the player inside it. Nothing plays until the visitor presses play; the film then runs with sound.
   Also: DECK.docKind replaces the word "Campaign" in the tab title and the nav; DECK.back = { href, label, nextLabel }. */
(function () {
  'use strict';
  var D = window.DECK, doc = document;
  if (!D) return;
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  if (D.docKind) {
    doc.title = D.title + ' — ' + D.docKind;
    var tag = doc.querySelector('#nav-brand span'); if (tag) tag.textContent = D.docKind + (D.year ? ' · ' + D.year : '');
  }
  if (!D.year) { var eb = doc.querySelector('.close-in .eyebrow'); if (eb && eb.lastChild) eb.lastChild.textContent = D.title; }
  if (D.back) {
    var b = doc.querySelector('.close-go .btn.solid');
    if (b) { b.setAttribute('href', D.back.href); if (D.back.label) b.lastChild.textContent = D.back.label; }
    var nx = doc.querySelector('.close-go .btn:not(.solid) small'); if (nx && D.back.nextLabel) nx.textContent = D.back.nextLabel;
  }

  var F = D.film, sec = doc.getElementById('film');
  if (!F || !sec) return;
  var wrap = sec.querySelector('.wrap'); if (!wrap) return;
  var size = (D.sizes || {})[F.poster], box = el('div', 'film-box rv-s in');
  if (size) box.style.setProperty('--fa', (size[0] / size[1]).toFixed(4));
  var poster = el('img'); poster.src = 'assets/' + F.poster + '.webp'; poster.alt = ''; poster.decoding = 'async'; poster.loading = 'lazy';
  var play = el('button', 'film-play'); play.type = 'button'; play.setAttribute('aria-label', 'Play the film with sound: ' + D.title);
  var cap = el('span'); cap.appendChild(el('b', null, F.label || 'Play the film')); cap.appendChild(el('small', null, (F.length ? F.length + ' · ' : '') + 'with sound'));
  play.appendChild(el('i')); play.appendChild(cap);
  box.appendChild(poster); box.appendChild(play);
  play.addEventListener('click', function () {
    var v = el('video'); v.controls = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
    v.poster = poster.src; v.src = F.src; v.setAttribute('aria-label', D.title);
    box.removeChild(play); box.removeChild(poster); box.appendChild(v); box.classList.add('on');
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    v.focus({ preventScroll: true });
  });
  wrap.appendChild(box);
  if (F.note || F.length) {
    var meta = el('p', 'film-meta');
    var left = el('span'); left.appendChild(el('b', null, 'Film')); left.appendChild(doc.createTextNode(F.note || ''));
    meta.appendChild(left);
    if (F.length) { var right = el('span'); right.appendChild(el('b', null, 'Length')); right.appendChild(doc.createTextNode(F.length)); meta.appendChild(right); }
    wrap.appendChild(meta);
  }
  doc.documentElement.setAttribute('data-film', 'ready');
})();
