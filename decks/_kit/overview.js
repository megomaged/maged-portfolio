/* Executive Overview (ticket 018): one optional block for any deck, shown right after its hero. Classic script, no
   build step, no content of its own. Look: overview.css (coloured by the deck's own variables).

   EXEC_OVERVIEW(o) returns a <section id="overview" class="xo">:
     o = { industry, scope, role, challenge, decision, execution, evidence,   // the seven lines, all from the deck's own copy
           decisionLabel,   // optional: "The idea" on a deck whose credit is not the creative direction
           next }           // the anchor of the deck's first chapter, e.g. '#idea'
   EXEC_OVERVIEW.role('Creative Director: Maged El-Gohary') -> 'Creative Director'  (My role = the deck's own credit)
   EXEC_OVERVIEW.fill(sectionElement, o) fills a section that is already in the page (decks with hand-written HTML).

   Campaign kit decks only add  overview: { … }  to data/campaign.js: kit.js places the block and takes the role from
   credit.role, so the two can never differ. */
(function () {
  'use strict';
  var doc = document;
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function fill(s, o) {
    s.id = s.id || 'overview';
    s.classList.add('xo');
    s.setAttribute('aria-label', 'Executive overview');
    var rows = [
      ['Industry', o.industry, 1], ['Scope', o.scope, 1], ['My role', o.role, 1],
      ['Challenge', o.challenge], [o.decisionLabel || 'My decision', o.decision], ['Execution', o.execution], ['Evidence', o.evidence]
    ];
    var dl = el('dl', 'xo-grid');
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (!r[1]) continue;
      var d = el('div', 'xo-i' + (r[2] ? ' xo-i--s' : ''));
      d.appendChild(el('dt', null, r[0])); d.appendChild(el('dd', null, r[1]));
      dl.appendChild(d);
    }
    var box = el('div', 'xo-in');
    box.appendChild(el('p', 'xo-k', 'Executive overview'));
    box.appendChild(dl);
    if (o.next) {
      var a = el('a', 'xo-go', 'View full presentation ');
      a.href = o.next; a.appendChild(el('i', null, '↓')); a.lastChild.setAttribute('aria-hidden', 'true');
      box.appendChild(a);
    }
    s.textContent = '';
    s.appendChild(box);
    return s;
  }
  function make(o) { return fill(el('section'), o); }
  make.fill = fill;
  make.role = function (credit) { return String(credit || '').split(':')[0].trim(); };
  window.EXEC_OVERVIEW = make;
})();
