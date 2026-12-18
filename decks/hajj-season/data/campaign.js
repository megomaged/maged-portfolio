/* Hajj Season — deck content (ticket 014).
   Sources: 04_darkroom/src/config.ts (print "hajj2": title, tags, description) and frames cut from
   02_site/public/media/films/hajj2.mp4. The Arabic line is the word the film's subtitles end on.
   No year is written: none is recorded in the project files.
   Colours from the film: the teal of the ward at night and the gold thread of the Kiswah. */
window.DECK = {
  slug: 'hajj-season',
  title: 'Hajj Season',
  brand: 'Andalusia Health',
  kind: 'Hajj film',
  docKind: 'Film',
  year: '',
  theme: { bg: '#04141A', bg2: '#0A252C', ink: '#F1ECDD', accent: '#C9963A', accentHi: '#EBC46E', accentText: '#EBC46E', onAccent: '#231704', glow2: '#2F9EA0' },
  line: { ar: 'لبيك' },
  sub: 'The second Hajj film: from a hospital ward to the Kaaba.',
  hero: { bg: ['11', '06', '09', '12'] },
  chips: [['2:23', 'film'], ['Live action'], ['Andalusia Studios']],
  idea: {
    lead: 'A man lies in a hospital bed in the Hajj season. A woman prays beside him. The film follows what joins that room to the place he longs for.',
    steps: [
      { l: 'The challenge', t: 'A second Hajj film that does not repeat the first. This one starts indoors, far from the crowds.' },
      { l: 'The decision', hot: true, t: 'One gold thread. The line on the ward monitor turns into a thread, and the thread becomes the embroidery of the Kiswah.' },
      { l: 'How it looks', t: 'Two worlds, two colours: the cold teal of the ward at night, and the warm white and gold of the Haram.' },
      { l: 'How it ends', t: 'He stands in ihram, facing the Kaaba, and the film closes on one word.' }
    ]
  },
  film: { src: '../../media/films/hajj2.mp4', poster: '11', length: '2:23', label: 'Play the film', note: 'The full film, with sound.' },
  back: { href: '../../#/work/s/films', label: 'Back to Films', nextLabel: 'Next presentation' },
  sections: [
    { id: 'film', label: 'Film', type: 'wall', title: ['The full ', 'film.'], groups: [] },
    { id: 'ward', label: 'The ward', type: 'rail', title: ['It starts ', 'in a hospital room.'], items: [
      { f: '02', cap: 'The room at night' },
      { f: '03', cap: 'The doctor' },
      { f: '04', cap: 'A prayer at the bedside' },
      { f: '05', cap: 'Holding his hand' },
      { f: '06', cap: 'Beside him' }
    ] },
    { id: 'thread', label: 'The thread', type: 'wall', title: ['One ', 'gold thread.'], note: 'From the ward to the workshop where the Kiswah is embroidered.', backdrop: '07', groups: [
      { per: 4.6, perSmall: 2.4, items: [
        { f: '07', cap: 'The thread' },
        { f: '08', cap: 'The embroiderer' },
        { f: '09', cap: 'The embroidery' },
        { f: '10', cap: 'The Kaaba from above' }
      ] }
    ] },
    { id: 'arrival', label: 'The arrival', type: 'wall', title: ['From the ward ', 'to the Kaaba.'], groups: [
      { per: 4.6, perSmall: 2.4, items: [
        { f: '11', cap: 'Pilgrims facing the Kaaba' },
        { f: '12', cap: 'First steps' },
        { f: '13', cap: 'Arrival' },
        { f: '14', cap: 'The page' },
        { f: '15', cap: 'A prayer' },
        { f: '16', cap: 'Open hands' },
        { f: '17', cap: 'The light' },
        { f: '18', cap: 'End frame' },
        { f: '01', cap: 'The hospital at night' }
      ] }
    ] }
  ],
  close: { note: 'From a hospital ward to the Kaaba.', backdrop: '17' },
  /* 018 · executive overview, shown after the hero. Every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare · Andalusia Health',
    scope: 'The second Hajj film: live action, 2:23',
    challenge: 'A second Hajj film that does not repeat the first. This one starts indoors, far from the crowds.',
    decision: 'One gold thread. The line on the ward monitor turns into a thread, and the thread is stitched into the Kiswah.',
    execution: 'Two worlds, two colours: the cold teal of the ward at night, and the warm white and gold of the Haram.',
    evidence: 'The full film plays below, with frames from the ward to the Kaaba.'
  },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by my team under my creative direction.' },
  next: { slug: 'hajj-heroes', title: 'Dedicated to the Health Heroes' },
  sizes: window.DECK_SIZES
};
