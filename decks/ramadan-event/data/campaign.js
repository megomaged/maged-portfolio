/* «بنكمل الصورة» — Ramadan staff event, deck content (ticket 021).
   Sources: the event film 02_site/public/media/films/ramadan-event.mp4 (1:40), the song ramadan-song.mp4 (1:50, web copy
   ramadan-song-web.mp4) and the five design renders in 01_curation/ramadan/. Every picture is a render or a frame of the
   two films (_ops/scripts/021_assets.py).
   The line is written as it stands on the event's own sign and on the mosaic: «بنكمل الصورة».
   Logos in the film and on the renders: Andalusia Health, Andalusia Heroes Engagement.
   No names, no figures, no year (none is stated for the event). No close portraits of guests; none of the mosaic
   portraits that end the song.
   Colours: the gold glow on black of the event design, plus the sage, terracotta and cream of the mosaic. */
window.DECK = {
  slug: 'ramadan-event',
  title: 'Completing the Picture',
  brand: 'Andalusia Health',
  kind: 'Ramadan staff event',
  docKind: 'Event',
  year: '',
  theme: { bg: '#0A0704', bg2: '#17110A', ink: '#F3E8D2', accent: '#D4A247', accentHi: '#F3CF7A', accentText: '#E9C46C', onAccent: '#1C1305', glow2: '#C0714B' },
  line: { ar: 'بنكمل الصورة' },
  sub: 'Completing the picture · Ramadan staff event. An Andalusia Heroes night where the guests place the last pieces of a mosaic wall themselves.',
  hero: { bg: ['01', '04', '02', '14'], blur: true },
  chips: [['Ramadan staff event'], ['3D event design'], ['Mosaic wall'], ['1:40', 'event film'], ['1:50', 'the song']],
  idea: {
    mean: 'The Arabic line means: we complete the picture.',
    lead: 'A staff night usually thanks people from a stage. This one hands them the last pieces.',
    steps: [
      { l: 'The challenge', t: 'Bring the people of Andalusia Health together for one Ramadan night, and make each of them part of the story instead of an audience for it.' },
      { l: 'The insight', t: 'A mosaic is nothing but small pieces. Take one away and the picture has a hole. A company works the same way.' },
      { l: 'The decision', hot: true, t: 'Build the whole night on one mosaic and leave it unfinished. The guests bring the missing pieces to the wall, and the picture is complete only when they do.' },
      { l: 'The execution', t: 'One idea in three forms: an event designed in 3D in gold light, a mosaic wall finished by hand on the night, and a song animated as a mosaic.' }
    ]
  },
  film: { src: '../../media/films/ramadan-event.mp4', poster: '08', length: '1:40', label: 'Play the event film', note: 'The event film, with sound: the arrival, the room, the awards and the mosaic wall.' },
  film2: { section: 'song', src: '../../media/films/ramadan-song-web.mp4', poster: '14', length: '1:50', label: 'Play the song', title: 'The song',
    note: 'The song, with sound. The lyrics are written on screen. It ends on a dedication to colleagues who passed away.' },
  back: { href: '../../#/work/s/events', label: 'Back to Events', nextLabel: 'Next presentation' },
  sections: [
    { id: 'film', label: 'Event film', type: 'wall', title: ['The night, ', 'on film.'], groups: [] },
    { id: 'design', label: 'The design', type: 'rail', title: ['Designed in 3D, ', 'in gold light.'], items: [
      { f: '01', cap: 'The entrance arch and its diamond sign' },
      { f: '04', cap: 'The arch gate' },
      { f: '02', cap: 'The stage: screen, crescent and lanterns' },
      { f: '05', cap: 'The mosaic artwork' }
    ] },
    { id: 'night', label: 'The night', type: 'wall', title: ['The last pieces ', 'are theirs.'], note: 'An iftar and an awards night in a hotel ballroom. Before it ends, the guests carry the missing pieces to the wall and press them in by hand.', groups: [
      { per: 3.4, perSmall: 1.8, items: [
        { f: '06', cap: 'The ballroom on the night' },
        { f: '08', cap: 'A missing piece comes to the wall' },
        { f: '09', cap: 'Pressed in by hand' }
      ] }
    ] },
    { id: 'song', label: 'The song', type: 'wall', title: ['The song, ', 'tile by tile.'], note: 'It opens on one line: «ليست عن أحداث حقيقية بعينها، لكنها عن واقع عايشناه بأنفسنا». Not about particular real events, but about a reality we lived ourselves. Then it follows a young man through the company, from his first day at the reception desk to the work he presents, all of it drawn as mosaic.', groups: [
      { per: 3.6, perSmall: 1.8, items: [
        { f: '10', cap: 'Sunrise: «مع كل نور للشمس»' },
        { f: '11', cap: 'He arrives at dusk' },
        { f: '12', cap: 'The first day, at reception' },
        { f: '14', cap: 'The picture, complete' }
      ] }
    ] },
    { id: 'craft', label: 'Craft', type: 'wall', title: ['Three crafts, ', 'one picture.'], note: 'The event was designed in 3D before anything was built: the arches, the stage and the mosaic wall. The night itself was produced live and filmed. The song is an AI animation in mosaic style, in the sage, terracotta and cream of the wall.', backdrop: '05', groups: [
      { per: 5, perSmall: 1.8, items: [
        { f: '03', cap: 'Event design in 3D: the mosaic wall in its frame' },
        { f: '07', cap: 'Live production: the awards, ready' },
        { f: '13', cap: 'AI mosaic animation: a scene from the song' }
      ] }
    ] }
  ],
  close: { note: 'The picture is complete only when everyone has placed their piece.', backdrop: '02' },
  overview: {
    industry: 'Healthcare · Andalusia Health',
    scope: 'A Ramadan staff event: event design in 3D, a mosaic wall, the event film and a song',
    challenge: 'Bring the people of Andalusia Health together for one Ramadan night, and make each of them part of the story instead of an audience for it.',
    decision: 'Build the whole night on one mosaic and leave it unfinished. The guests bring the missing pieces to the wall, and the picture is complete only when they do.',
    execution: 'An event designed in 3D in gold light, a mosaic wall finished by hand on the night, and a song animated as a mosaic.',
    evidence: 'The event film and the song play below, with the design renders and frames from both films.'
  },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by my team under my creative direction.' },
  next: { slug: 'banque-misr', title: 'Horizons Without Limits' },
  sizes: window.DECK_SIZES
};
