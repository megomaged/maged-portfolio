/* Get Well Soon (ألف سلامة) — deck content (ticket 014).
   Sources: 04_darkroom/src/config.ts (print "getwell": title, tags, description) and frames cut from
   02_site/public/media/films/getwell.mp4. The Arabic lines are the ones on screen in the film's last frames.
   No year is written: none is recorded in the project files.
   Colours from the film: the warm lamps of the rooms, the pink of the flowers.
   022 · key visuals added: kv-h1..h7 and kv-v1..v8 are cropped from Maged's campaign PDF «ألف سلامة»
   (01_curation/getwell_pdf/source.pdf, p03-p09 and p11-p12). Captions name the service written on each layout.
   One layout prints a yearly figure inside the artwork; the deck's own text does not repeat it. */
window.DECK = {
  slug: 'get-well-soon',
  title: 'Get Well Soon',
  brand: 'Andalusia Hospitals',
  kind: 'Film and key visuals',
  docKind: 'Film',
  year: '',
  theme: { light: true, bg: '#FAEEE8', bg2: '#FFFFFF', ink: '#3A1F22', accent: '#C24A66', accentHi: '#DB6E86', accentText: '#B03A57', onAccent: '#FFFFFF', glow2: '#F0B48C' },
  line: { ar: 'ألف سلامة' },
  subAr: 'كل يوم.. معانا بألف سلامة',
  sub: 'Flowers, a hospital bed and the small kindness of a visit, shot as a short film. Then the same line, built as a key visual.',
  hero: { bg: ['03', '04', '15', '07'], blur: true },
  chips: [['2:03', 'film'], ['15', 'key visuals'], ['Andalusia Hospitals']],
  idea: {
    mean: '"Alf salama" is what people in Egypt say at a bedside. It means: get well soon.',
    lead: 'A hospital film usually shows the hospital. This one shows the visits: the people who come through the door with flowers, jokes and a pen for the cast.',
    steps: [
      { l: 'The challenge', t: 'Say that people get well here, every day. In the film, without one medical claim on screen.' },
      { l: 'The decision', hot: true, t: 'Tell it through the visitors. A friend with a bouquet, team-mates signing a cast, a father holding his newborn.' },
      { l: 'How it looks', t: 'Warm lamps and soft rooms. The operating theatre appears in short, dark cuts, so the rooms feel warmer.' },
      { l: 'How it ends', t: 'On the line itself, written over the hospital at dusk. The key visuals start from that line.' }
    ]
  },
  film: { src: '../../media/films/getwell.mp4', poster: '04', length: '2:03', label: 'Play the film', note: 'The full film, with sound.' },
  back: { href: '../../#/work/s/films', label: 'Back to Films', nextLabel: 'Next presentation' },
  sections: [
    { id: 'film', label: 'Film', type: 'wall', title: ['The full ', 'film.'], groups: [] },
    { id: 'visits', label: 'The visits', type: 'rail', title: ['Every room, ', 'a visit.'], items: [
      { f: '03', cap: 'The bouquet' },
      { f: '04', cap: 'A friend at the bedside' },
      { f: '01', cap: 'In her room' },
      { f: '06', cap: 'A photo to keep' },
      { f: '11', cap: 'Team-mates in the room' },
      { f: '12', cap: 'Signing the cast' },
      { f: '13', cap: 'New parents' },
      { f: '14', cap: 'The newborn' },
      { f: '15', cap: 'The new family' }
    ] },
    { id: 'care', label: 'The care', type: 'wall', title: ['Behind ', 'every visit.'], note: 'The people and the rooms around the stories.', backdrop: '09', groups: [
      { per: 4.2, perSmall: 2.6, items: [
        { f: '02', cap: 'The night round' },
        { f: '05', cap: 'The operating theatre' },
        { f: '08', cap: 'The doctor on his round' },
        { f: '07', cap: 'On the round' },
        { f: '09', cap: 'A hand on the bed' },
        { f: '10', cap: 'The match, before the injury' },
        { f: '18', cap: 'The visitor arrives' }
      ] }
    ] },
    { id: 'line', label: 'The line', type: 'wall', title: ['The last ', 'two frames.'], groups: [
      { per: 2.8, perSmall: 1.4, items: [
        { f: '16', cap: 'Closing line, first frame' },
        { f: '17', cap: 'Closing line, over the hospital at dusk' }
      ] }
    ] },
    { id: 'kv', label: 'Key visuals', type: 'wall', title: ['A thousand get‑wells, ', 'one sculpture.'],
      note: 'The line the film ends on, built as an object: a gold 1000 whose zeros are hospital rooms. In every layout one patient walks out of the last room, well again.', groups: [
      { per: 2.4, perSmall: 2.4, items: [
        { f: 'kv-h1', cap: 'Maternity, the main horizontal layout' }
      ] },
      { h: 'Upright', n: '8 vertical layouts', per: 4.6, perSmall: 1.1, items: [
        { f: 'kv-v1', cap: 'General surgery, vertical' },
        { f: 'kv-v2', cap: 'Maternity, vertical' },
        { f: 'kv-v3', cap: 'Orthopaedic surgery and rehabilitation, vertical' },
        { f: 'kv-v4', cap: 'Maternity, second mother, vertical' },
        { f: 'kv-v5', cap: 'Orthopaedic arthroscopy and surgery, vertical' },
        { f: 'kv-v6', cap: 'Aortic valve without open-heart surgery, vertical' },
        { f: 'kv-v7', cap: 'Cardiac electrophysiology, vertical' },
        { f: 'kv-v8', cap: 'Orthopaedic surgery and rehabilitation, second patient, vertical' }
      ] }
    ] },
    { id: 'rooms', label: 'The rooms', type: 'rail', title: ['Each zero, ', 'a room.'], items: [
      { f: 'kv-h2', cap: 'Aortic valve, without open-heart surgery' },
      { f: 'kv-h3', cap: 'Cardiac electrophysiology' },
      { f: 'kv-h4', cap: 'Orthopaedic arthroscopy and surgery' },
      { f: 'kv-h5', cap: 'General surgery' },
      { f: 'kv-h6', cap: 'Orthopaedic surgery and rehabilitation' },
      { f: 'kv-h7', cap: 'Orthopaedic surgery and rehabilitation, a younger patient' }
    ] }
  ],
  close: { note: 'One line, said twice: in a film about the visits, and in a sculpture of the rooms.', backdrop: '03' },
  /* 018 · executive overview, shown after the hero. Every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare · Andalusia Hospitals',
    scope: 'A live-action film, 2:03, and a key-visual system: 7 horizontal and 8 vertical layouts',
    challenge: 'Say that people get well here, every day. In the film, without one medical claim on screen.',
    decision: 'Tell it through the visitors. A friend with a bouquet, team-mates signing a cast, a father holding his newborn.',
    execution: 'The film: warm lamps and soft rooms, the operating theatre in short, dark cuts. The key visuals: a gold 1000 whose zeros are hospital rooms, with one patient walking out.',
    evidence: 'The full film plays below, with frames from the visits and the 15 key visuals.'
  },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by my team under my creative direction.' },
  next: { slug: 'banque-misr', title: 'Horizons Without Limits' },
  sizes: window.DECK_SIZES
};
