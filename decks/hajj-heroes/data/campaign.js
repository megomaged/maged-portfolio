/* Dedicated to the Health Heroes — deck content (ticket 014).
   Sources: 02_site/content/projects.json (entry "hajj": title, Arabic title, year, summary, chapter texts) and frames
   cut from 02_site/public/media/films/hajj.mp4. The Arabic line is the dedication shown at the opening of the film.
   Colours from the film: ihram white, sand, and the amber of the sun over Arafat. */
window.DECK = {
  slug: 'hajj-heroes',
  title: 'Dedicated to the Health Heroes',
  brand: 'Andalusia Health',
  kind: 'Hajj film',
  docKind: 'Film',
  year: '2025',
  theme: { light: true, bg: '#F6EFE3', bg2: '#FFFFFF', ink: '#2A1D10', accent: '#B8691E', accentHi: '#D98A2B', accentText: '#A35A14', onAccent: '#FFFFFF', glow2: '#F2C879' },
  line: { ar: 'إهداء إلى أبطال الصحة' },
  sub: 'A Hajj-season film told in the pilgrim\'s own voice, from the clinic tent to Arafat, for the doctors and nurses who serve the pilgrims.',
  hero: { bg: ['04', '15', '05', '17'], blur: true },
  chips: [['2025'], ['2:10', 'film'], ['Arabic voice-over'], ['On-screen poetry']],
  idea: {
    lead: 'Every Hajj season has thousands of true stories. This film tells one of them, and gives it to the people who made it end well.',
    steps: [
      { l: 'The challenge', t: 'Thank the medical teams of the Hajj season without making a film about the hospital.' },
      { l: 'The decision', hot: true, t: 'Let the pilgrim tell it. He climbs, he falls, he is carried to the clinic tent, and he stands again at sunset. The thanks is his.' },
      { l: 'How it looks', t: 'Light carries the story: the clinic tent at dawn, the mountain at sunset, a pilgrim\'s face in the night.' },
      { l: 'How it sounds', t: 'An Arabic voice-over, with lines of poetry written across the frame.' }
    ]
  },
  film: { src: '../../media/films/hajj.mp4', poster: '15', length: '2:10', label: 'Play the film', note: 'The full film. Arabic voice-over and on-screen poetry.' },
  back: { href: '../../#/work/s/films', label: 'Back to Films', nextLabel: 'Next presentation' },
  sections: [
    { id: 'film', label: 'Film', type: 'wall', title: ['The full ', 'film.'], groups: [] },
    { id: 'pilgrim', label: 'The pilgrim', type: 'rail', title: ['One pilgrim, ', 'in his own voice.'], items: [
      { f: '03', cap: 'Among the pilgrims' },
      { f: '04', cap: 'The mountain' },
      { f: '05', cap: 'A prayer above the crowd' },
      { f: '06', cap: 'The climb' },
      { f: '07', cap: 'The fall' },
      { f: '08', cap: 'Hands raised' },
      { f: '09', cap: 'The pilgrim, praying' }
    ] },
    { id: 'heroes', label: 'The heroes', type: 'wall', title: ['The people ', 'who serve him.'], note: 'The clinic tent, the ward and the road.', backdrop: '12', groups: [
      { per: 3.4, perSmall: 1.8, items: [
        { f: '10', cap: 'The doctor' },
        { f: '11', cap: 'In the clinic tent' },
        { f: '12', cap: 'The ward at dawn' },
        { f: '13', cap: 'The ambulances' },
        { f: '14', cap: 'The medical team' }
      ] }
    ] },
    { id: 'light', label: 'Light', type: 'wall', title: ['From dawn ', 'to sunset.'], groups: [
      { per: 3.4, perSmall: 1.8, items: [
        { f: '01', cap: 'Opening: above the clouds' },
        { f: '02', cap: 'The dedication' },
        { f: '15', cap: 'Arafat at sunset' },
        { f: '16', cap: 'The pilgrim at sunset' },
        { f: '17', cap: 'Standing again' },
        { f: '18', cap: 'End frame' }
      ] }
    ] }
  ],
  close: { note: 'Dedicated to the doctors and nurses who serve the pilgrims.', backdrop: '15' },
  /* 018 · executive overview, shown after the hero. Every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare · Andalusia Health',
    scope: 'A Hajj-season film, 2:10, with Arabic voice-over and on-screen poetry',
    challenge: 'Thank the medical teams of the Hajj season without making a film about the hospital.',
    decision: 'Let the pilgrim tell it. He climbs, he falls, he is carried to the clinic tent, and he stands again at sunset. The thanks is his.',
    execution: 'Light carries the story: the clinic tent at dawn, the mountain at sunset, a pilgrim’s face in the night.',
    evidence: 'The full film plays below, with frames from the story.'
  },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by my team under my creative direction.' },
  next: { slug: 'get-well-soon', title: 'Get Well Soon' },
  sizes: window.DECK_SIZES
};
