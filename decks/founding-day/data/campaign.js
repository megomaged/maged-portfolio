/* Founding Day (يوم التأسيس) — deck content (ticket 017, replaces the 014 LinkedIn collage version).
   Source: the film itself, 02_site/public/media/films/founding-day.mp4 (2:17, 1280x720), confirmed by Maged as his
   Founding Day campaign (GOAL.md, 2026-12-18). Every picture is a frame of that film (_ops/scripts/017_assets.py).
   Arabic lines are the ones written on screen: the opening line at 0:05 and the end title at 2:11.
   No year: the only date in the film is the founding year on the Founding Day logo, not the film's year.
   Colours from the film: night blue, dusty sand, ward teal. */
window.DECK = {
  slug: 'founding-day',
  title: 'Founding Day',
  brand: 'Andalusia Health',
  kind: 'Saudi Founding Day film',
  docKind: 'Film',
  year: '',
  theme: { bg: '#080F17', bg2: '#101D27', ink: '#F3E8D2', accent: '#C9995A', accentHi: '#E8C48A', accentText: '#E8C48A', onAccent: '#22170A', glow2: '#2E8C86' },
  line: { ar: 'ماذا لو أن التاريخ فقد سطرًا واحدًا؟' },
  subAr: 'يوم التأسيس',
  sub: 'An AI-animated short film for Saudi Founding Day. It imagines the region if the founding had never happened, then writes the line back in.',
  hero: { bg: ['02', '08', '05'], blur: true },
  chips: [['2:17', 'film'], ['AI animation'], ['Arabic verse on screen']],
  idea: {
    mean: 'The line asks: what if history had lost a single line?',
    lead: 'A Founding Day film usually celebrates what was built. This one takes it away first. A piece of the map goes missing, and we watch what life is without it.',
    steps: [
      { l: 'The challenge', t: 'A Founding Day film from a health group that is more than a green greeting with a logo on it.' },
      { l: 'The decision', hot: true, t: 'Tell it from the absence. Show the world where that one line was never written: no safe road, no school, no doctor. Then write the line back.' },
      { l: 'How it is built', t: 'Each dark scene comes back in daylight. The girl chased through the alley raises her hand in class. The pilgrims\' bus that drove alone at night rides with an escort. The clinic on the floor becomes a hospital room.' },
      { l: 'Where health comes in', t: 'The verse on screen says that without that day there would be no doctor for the illness and no cure for the wound. The film answers with a hospital lobby and a bedside.' }
    ]
  },
  film: { src: '../../media/films/founding-day.mp4', poster: '02', length: '2:17', label: 'Play the film', note: 'The full film. AI animation, with Arabic verse on screen.' },
  back: { href: '../../#/work/s/campaigns', nextLabel: 'Next presentation' },
  sections: [
    { id: 'film', label: 'Film', type: 'wall', title: ['The full ', 'film.'], groups: [] },
    { id: 'without', label: 'Without', type: 'rail', title: ['The world ', 'without that line.'], items: [
      { f: '01', cap: 'A piece is missing from the globe' },
      { f: '02', cap: 'A lone traveller in the storm' },
      { f: '03', cap: 'A girl chased through the alley' },
      { f: '04', cap: 'An orange changes hands' },
      { f: '05', cap: 'A bus alone in the night' },
      { f: '06', cap: 'The map with a hole in it' },
      { f: '07', cap: 'A clinic on the floor' }
    ] },
    { id: 'with', label: 'With', type: 'wall', title: ['Then the line ', 'is written.'], note: 'The same people, with the founding in place.', groups: [
      { per: 3.4, perSmall: 1.8, items: [
        { f: '08', cap: 'The flag leaves the tent' },
        { f: '09', cap: 'The girl, now in class' },
        { f: '10', cap: 'The pilgrims\' bus, escorted' },
        { f: '11', cap: 'A hospital room' }
      ] }
    ] },
    { id: 'craft', label: 'Craft', type: 'wall', title: ['AI animation, ', 'graded like cinema.'], note: 'Every shot is AI animation. The grade carries the story: night blue and sick teal for the world without, sunrise and daylight for the world with.', groups: [
      { per: 3.4, perSmall: 1.8, items: [
        { f: '05', cap: 'Night blue' },
        { f: '07', cap: 'Ward teal' },
        { f: '08', cap: 'Sunrise on sand' },
        { f: '12', cap: 'End title, in gold light' }
      ] }
    ] }
  ],
  close: { note: '«يوم بدينا غيّرنا التاريخ» The day we began, we changed history.', backdrop: '08' },
  /* 018 · executive overview, shown after the hero. Every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare · Andalusia Health',
    scope: 'An AI-animated short film for Saudi Founding Day, 2:17',
    challenge: 'A Founding Day film from a health group that is more than a green greeting with a logo on it.',
    decision: 'Tell it from the absence. Show the world where that one line was never written, then write the line back.',
    execution: 'Every shot is AI animation. The grade carries the story: night blue and sick teal for the world without, sunrise and daylight for the world with.',
    evidence: 'The full film plays below, with frames from both halves of the story.'
  },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by my team under my creative direction.' },
  next: { slug: 'banque-misr', title: 'Horizons Without Limits' },
  sizes: window.DECK_SIZES
};
