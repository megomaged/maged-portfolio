/* Horizons Without Limits — deck content (ticket 014).
   Sources: 02_site/content/projects.json (entry "horizons": line, challenge, decision), frames cut from
   02_site/public/media/films/horizons.mp4 (the event film published by Andalusia Health), and the teaser post on the
   Andalusia Health Egypt LinkedIn page (screenshot of the teaser frame, notes in 01_curation/linkedin_company_posts.md).
   No amounts or terms of the agreement appear here, by rule.
   Colours from the stage: the night blue of the LED wall, the aurora green above the building, the red light trails. */
window.DECK = {
  slug: 'banque-misr',
  title: 'Horizons Without Limits',
  brand: 'Andalusia Health × Banque Misr',
  kind: 'Brand event',
  docKind: 'Event',
  year: '2026',
  theme: { bg: '#050D1C', bg2: '#0B1A33', ink: '#EEF4FB', accent: '#18B89A', accentHi: '#5FE3C4', accentText: '#7FEAD0', onAccent: '#03201A', glow2: '#E2574C' },
  line: { ar: 'آفاق… تتجاوز الحدود' },
  sub: 'Horizons Without Limits. A signing between a hospital group and its banks, staged as a brand moment: one line, one main visual, one stage.',
  hero: { bg: ['02', '01', '03', '08'] },
  chips: [['2026'], ['1', 'line'], ['1', 'main visual'], ['Event · LED stage · Film']],
  idea: {
    lead: 'On paper, a signing is a contract and a handshake. This one had to read as a moment of growth for the brand: in the room, on the screens and in the film afterwards.',
    steps: [
      { l: 'The challenge', t: 'Make a formal signing feel like the opening of a new chapter, for the guests in the room and for everyone who would only see the film.' },
      { l: 'The decision', hot: true, t: 'One line and one main visual: the future hospital at the centre of a city at night, under a green sky, with light trails pulling toward it.' },
      { l: 'What was made', t: 'The LED stage, the branded backdrop, the talk set, a teaser for social media and the event film. All of them carry the same image.' },
      { l: 'Where it ran', t: 'In the ballroom on the day, and afterwards on Andalusia Health channels as the event film.' }
    ]
  },
  film: { src: '../../media/films/horizons.mp4', poster: '02', length: '1:57', label: 'Play the event film', note: 'The event film published by Andalusia Health.' },
  back: { href: '../../#/work/s/campaigns', nextLabel: 'Next presentation' },
  sections: [
    { id: 'film', label: 'Film', type: 'wall', title: ['The room, the stage, ', 'the signing.'], groups: [] },
    { id: 'stage', label: 'Stage', type: 'rail', title: ['One visual, ', 'every surface.'], items: [
      { f: '02', cap: 'The LED stage: the line, the partners and the main visual' },
      { f: '01', cap: 'The ballroom on the day' },
      { f: '03', cap: 'The LED entrance to the room' },
      { f: '04', cap: 'The talk set, with the line in Arabic and English' }
    ] },
    { id: 'screens', label: 'Screens', type: 'wall', title: ['Every screen ', 'in the venue.'], note: 'The screen content made for the venue, each piece cut to the shape of its screen. Silent loops.', groups: [] },
    { id: 'room', label: 'On the day', type: 'wall', title: ['In the room, ', 'on the day.'], note: 'Frames from the event film.', backdrop: '03', groups: [
      { per: 3.4, perSmall: 1.8, items: [
        { f: '05', cap: 'The branded backdrop' },
        { f: '06', cap: 'The signing table' },
        { f: '07', cap: 'The host on the LED stage' }
      ] }
    ] },
    { id: 'teaser', label: 'Teaser', type: 'wall', title: ['Before the day: ', 'stay tuned.'], note: 'The teaser published before the event: a building rising under the same green sky. Frame captured from the public post.', groups: [
      { per: 1.8, perSmall: 1.8, items: [
        { f: '08', cap: 'Teaser frame · Andalusia Health Egypt on LinkedIn' }
      ] }
    ] }
  ],
  /* 025 · venue screens. Web copies of the event's own screen files (01_curation/banque_event, not in the site):
     02_site/public/media/films/bm-screen-<n>.mp4 + .jpg poster. kv = assets/09.webp, the main-screen key visual
     cropped below its headline. Built by screens.js. a = width / height. */
  screens: {
    base: '../../media/films/bm-screen-',
    kv: { f: '09', cap: 'Main screen · the key visual', alt: 'The key visual: the partner logos and the line above a city on the water at night, under a green sky' },
    wide: [{ n: 'gate', cap: 'Front gate', a: 1.8333 }, { n: 'tunnel', cap: 'Front tunnel', a: 1.8333 }],
    pair: [{ n: 'tunnel-l', cap: 'Tunnel, left', a: 1.2 }, { n: 'tunnel-r', cap: 'Tunnel, right', a: 1.2 }],
    tower: { n: 'tower', cap: 'Tower', a: 0.4 }
  },
  close: { note: 'The event took place as shown. No audience or media figures are published here.', backdrop: '01' },
  /* 018 · executive overview, shown after the hero. Every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare and banking · Andalusia Health × Banque Misr',
    scope: 'Brand event: LED stage, branded backdrop, talk set, teaser and event film',
    challenge: 'Make a formal signing feel like the opening of a new chapter, for the guests in the room and for everyone who would only see the film.',
    decision: 'One line and one main visual: the future hospital at the centre of a city at night, with light trails pulling toward it.',
    execution: 'The LED stage, every screen in the venue, the branded backdrop, the talk set, a teaser for social media and the event film. All of them carry the same image.',
    evidence: 'The event took place as shown. No audience or media figures are published here.'
  },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by his team, with Andalusia Studios and the production partner.' },
  next: { slug: 'hajj-season', title: 'Hajj Season' },
  sizes: window.DECK_SIZES
};
