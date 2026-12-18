/* Father's Day (يوم الأب) — deck content (ticket 019).
   Source: the film itself, 02_site/public/media/films/fathers-day.mp4 (1:31, 1280x720), sent by Maged as his
   Father's Day campaign. Every picture is a frame of that film (_ops/scripts/019_assets.py).
   The film has no Arabic title on screen, so the hero line is «يوم الأب». The only written Arabic line in the
   film is «السيرفر وقععع» (0:53). No year: none is visible in the film. No names of children or staff.
   Colours from the film: the warm brown of the vest and the desks, the pink of the toy phone, office green. */
window.DECK = {
  slug: 'fathers-day',
  title: 'Father\'s Day',
  brand: 'Andalusia Health',
  kind: 'Father\'s Day film',
  docKind: 'Film',
  year: '',
  theme: { bg: '#1B110B', bg2: '#2A1A11', ink: '#F7EBDD', accent: '#DE4A82', accentHi: '#F58DB2', accentText: '#F58DB2', onAccent: '#FFFFFF', glow2: '#5FA88E' },
  line: { ar: 'يوم الأب' },
  sub: 'For Father\'s Day, the children of our staff take their parents\' desks. A live-action film, shot in our own offices.',
  hero: { bg: ['03', '11', '07', '12'], blur: true },
  chips: [['1:31', 'film'], ['Live action'], ['Andalusia Heroes · Engagement']],
  idea: {
    mean: 'The Arabic title means: Father\'s Day.',
    lead: 'A Father\'s Day film usually thanks the father. This one gives his desk to his children, and watches what they do with it.',
    steps: [
      { l: 'The challenge', t: 'Mark Father\'s Day for our own people, inside the company, with something warmer than a greeting.' },
      { l: 'The insight', t: 'Every child has played "office". They already know the part: the phone, the keyboard, the serious face.' },
      { l: 'The decision', hot: true, t: 'Let the children take the desks. The film opens on my own name plate, a marker writes a new name over it, and a child sits in each chair.' },
      { l: 'The execution', t: 'A toy phone, a cereal bowl by the laptop, and one shouted line: the server is down. The office turns into a playground. It ends at night, with a child asleep at the keyboard.' }
    ]
  },
  film: { src: '../../media/films/fathers-day.mp4', poster: '00', length: '1:31', label: 'Play the film', note: 'The full film, with sound.' },
  back: { href: '../../#/work/s/campaigns', nextLabel: 'Next presentation' },
  sections: [
    { id: 'film', label: 'Film', type: 'wall', title: ['The full ', 'film.'], groups: [] },
    { id: 'desks', label: 'The desks', type: 'rail', title: ['The desks, ', 'taken over.'], items: [
      { f: '01', cap: 'It opens on a desk name plate' },
      { f: '03', cap: 'A call on the toy phone' },
      { f: '04', cap: 'On the phone, at the laptop' },
      { f: '05', cap: 'Small hands on the keyboard' },
      { f: '07', cap: 'A cereal bowl on the desk' },
      { f: '08', cap: 'At the computer' }
    ] },
    { id: 'server', label: 'The server', type: 'wall', title: ['One line: ', 'the server is down.'], note: 'The only words written on screen are «السيرفر وقععع». After that, the office is theirs.', groups: [
      { per: 2.8, perSmall: 1.4, items: [
        { f: '09', cap: 'The shout at the door' },
        { f: '10', cap: 'The news lands' },
        { f: '11', cap: 'Running through the office' },
        { f: '12', cap: 'Paper in the air' }
      ] }
    ] },
    { id: 'night', label: 'The night', type: 'wall', title: ['Then the office ', 'goes quiet.'], note: 'The last scene is one dark room and one lit screen.', groups: [
      { per: 2.8, perSmall: 1.4, items: [
        { f: '13', cap: 'Asleep at the keyboard' },
        { f: '14', cap: 'A grown-up walks in' }
      ] }
    ] },
    { id: 'craft', label: 'Craft', type: 'wall', title: ['Live action, ', 'in our own office.'], note: 'An internal film, shot in the office with the real families of our staff. Three looks carry it: lamp light and wood at the desks, green daylight when the room breaks loose, blue for the night.', groups: [
      { per: 5.6, perSmall: 2.8, items: [
        { f: '15', cap: 'Opening: Andalusia Heroes, Engagement' },
        { f: '02', cap: 'The prop: a pink toy phone' },
        { f: '06', cap: 'Close-up: eyes on the screen' },
        { f: '13', cap: 'Night, lit by one screen' }
      ] }
    ] }
  ],
  close: { note: 'For the parents whose desks these are.', backdrop: '12' },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by my team under my creative direction.' },
  next: { slug: 'get-well-soon', title: 'Get Well Soon' },
  sizes: window.DECK_SIZES
};
