/* «جايين معاك» (Gayeen Maak, "We're coming with you") — deck content (ticket 023).
   Source: Maged's campaign PDF "Gayeen M3ak Visuals", 8 pages, rendered to 01_curation/gayeen_pdf/pages/p01..p08.jpg.
   Every picture is one of those pages or a crop of one (_ops/scripts/023_assets.py). Nothing is generated.
   Written on the visuals: Andalusia Hospitals, «جايين معاك», the place lines «في الساحل» / «في البيت» / «في الشغل»,
   «نزّل الأبلكيشن», 16781, a 24-hours mark, the store badges and the «دوت كير» badge.
   No year: none is visible on the pages. No names.
   Ticket 024 adds the chapter 'street': photographs cut from the outdoor book of the same campaign
   (01_curation/billboard_pdf, _ops/scripts/024_assets.py). They are mockups and are labelled so. The media plan
   of that book (places, formats' dimensions, counts) is internal and is not in this deck.
   Colours from the visuals: sand ground, deep sea-blue ink, terracotta and flamingo pink accents. */
window.DECK = {
  slug: 'gayeen-maak',
  title: 'Gayeen Maak',
  brand: 'Andalusia Hospitals',
  kind: 'App campaign',
  docKind: 'Campaign',
  year: '',
  theme: { light: true, bg: '#F3E4CC', bg2: '#FBF2E2', ink: '#0F3857', accent: '#C9502B', accentHi: '#EE6F96', accentText: '#A63C1B', onAccent: '#FFFFFF', glow2: '#3D9FE0' },
  line: { ar: 'جايين معاك' },
  subAr: 'في الساحل · في البيت · في الشغل',
  sub: 'We’re coming with you. A summer campaign for the Andalusia Hospitals app: care that turns up wherever you are, on the coast, at home and at work.',
  hero: { bg: ['s03', 's01', 's06', 's08'], blur: true },
  chips: [['8', 'key visuals'], ['3', 'places'], ['Coast · Home · Work'], ['Outdoor', 'Alexandria and Cairo'], ['16781', 'hotline']],
  idea: {
    mean: 'The line means: we’re coming with you.',
    lead: 'In summer people leave the city, and the hospital stays where it is. The phone does not: it goes to the beach, the sofa and the desk. So the campaign makes one promise and shows it literally. The doctor comes to you, through your phone.',
    steps: [
      { l: 'The challenge', t: 'Ask people to download the Andalusia Hospitals app in the season when they are away from the hospital.' },
      { l: 'The insight', t: 'Nobody takes a hospital on holiday. Everybody takes a phone.' },
      { l: 'The decision', hot: true, t: 'Make the app a promise about place: «جايين معاك». One lockup, and under it a place line that changes: on the coast, at home, at work.' },
      { l: 'The execution', t: 'Eight key visuals. A frosted-glass panel holds the lockup, the call «نزّل الأبلكيشن» (download the app) and the hotline 16781. Beside it a doctor turns up where you are, in most of them stepping out of a giant phone.' }
    ]
  },
  sections: [
    { id: 'coast', label: 'On the coast', type: 'rail', title: ['On the coast: ', '«في الساحل».'], items: [
      { f: '01', cap: 'An ambulance at the water’s edge, a doctor on watch with binoculars' },
      { f: '02', cap: 'A doctor treats a girl’s knee on the sand' },
      { f: '03', cap: 'A doctor steps out of a giant phone toward a man in a beach chair' },
      { f: '04', cap: 'A doctor checks a leg cast, deck chair to deck chair' },
      { f: '05', cap: 'A family, a doctor and a mobile-clinic van beside a giant phone' }
    ] },
    { id: 'home', label: 'At home', type: 'wall', title: ['At home: ', '«في البيت».'], note: 'The place line changes and the light moves indoors. In one living room the doctor walks in through the phone; in the other the phone is already in her hand.', groups: [
      { per: 1.9, perSmall: 1.9, items: [
        { f: '06', cap: 'At home · a doctor steps out of a phone into the living room' },
        { f: '07', cap: 'At home · a woman on the sofa with her phone' }
      ] },
      { h: 'Details', n: 'Crops', per: 2.3, perSmall: 1.1, items: [
        { f: 'h06', cap: 'Detail · on the sofa, phone in hand' },
        { f: 'h07', cap: 'Detail · the pink sofa' }
      ] }
    ] },
    { id: 'work', label: 'At work', type: 'wall', title: ['At work: ', '«في الشغل».'], note: 'The same doorway, opened in an office: the doctor steps out of the phone toward a man at his desk.', groups: [
      { per: 1.9, perSmall: 1.9, items: [
        { f: '08', cap: 'At work · a doctor steps out of a phone into an office' }
      ] },
      { h: 'Details', n: 'Crops', per: 2.1, perSmall: 1.8, items: [
        { f: 'w08b', cap: 'Detail · one step out of the screen' },
        { f: 'w08a', cap: 'Detail · at the desk, phone in hand' }
      ] }
    ] },
    { id: 'street', label: 'On the street', type: 'wall', title: ['On the street: ', '«في الشارع».'], note: 'The same visuals, taken outdoors in Alexandria and Cairo. Every picture here is a mockup: the artwork placed on each outdoor format, from roadside unipoles down to light boxes at eye level.', groups: [
      { per: 2.3, perSmall: 1.2, items: [
        { f: 'out-cover', cap: 'Mockup · billboard against the sky' },
        { f: 'out-unipole2', cap: 'Mockup · unipole, the family visual' }
      ] },
      { h: 'Above the road', n: 'Large formats', per: 3.9, perSmall: 1.9, items: [
        { f: 'out-bridge', cap: 'Mockup · bridge billboard' },
        { f: 'out-tball', cap: 'Mockup · mega board' },
        { f: 'out-mega', cap: 'Mockup · mega board on a building' },
        { f: 'out-wall', cap: 'Mockup · wall billboard' }
      ] },
      { h: 'At eye level', n: 'Street formats', per: 4.3, perSmall: 1.4, items: [
        { f: 'out-box', cap: 'Mockup · street light box, on the coast' },
        { f: 'out-box2', cap: 'Mockup · street light box, at home' },
        { f: 'out-stand', cap: 'Mockup · street stand' },
        { f: 'out-sign', cap: 'Mockup · street billboard' },
        { f: 'out-sign2', cap: 'Mockup · street billboard, the family visual' },
        { f: 'out-unipole', cap: 'Mockup · unipole' }
      ] }
    ] },
    { id: 'craft', label: 'Craft', type: 'wall', title: ['One system, ', 'three places.'], note: 'Three things hold the eight visuals together: a glass panel for the lockup, the phone as a doorway, and a summer palette.', backdrop: 's01', groups: [
      { h: 'The glass panel', n: 'Three place lines', per: 2.1, perSmall: 1.4, items: [
        { f: 'c01', cap: 'The panel · «في الساحل», on the coast' },
        { f: 'c06', cap: 'The panel · «في البيت», at home' },
        { f: 'c08', cap: 'The panel · «في الشغل», at work' }
      ] },
      { h: 'The phone as a doorway', n: 'The app as a way in', per: 2.9, perSmall: 1.5, items: [
        { f: 'k03', cap: 'The doorway · a clinic inside the phone, the beach outside' },
        { f: 'k06', cap: 'The doorway · into the living room' },
        { f: 'k05', cap: 'The doorway · the phone standing in the sand behind the van' }
      ] },
      { h: 'A summer palette', n: 'Four colours', per: 2.7, perSmall: 1.4, items: [
        { f: 'p01', cap: 'Sea blue · the ambulance at the water’s edge' },
        { f: 'p03', cap: 'Sand · the hospital’s mark, built as a sandcastle' },
        { f: 'p02', cap: 'Flamingo pink · the painted wood wall' },
        { f: 'p04', cap: 'Terracotta · the clay table on the sand' }
      ] }
    ] }
  ],
  close: { note: 'On the coast, at home, at work: download the app.', backdrop: 's03' },
  /* executive overview (the 018 component in _kit): every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare · Andalusia Hospitals',
    scope: 'App campaign in eight key visuals, across three places: the coast, home and work',
    challenge: 'Ask people to download the Andalusia Hospitals app in the season when they are away from the hospital.',
    decision: 'Make the app a promise about place: «جايين معاك», we’re coming with you. One lockup, with a place line that changes.',
    execution: 'Eight key visuals. A frosted-glass panel holds the lockup, the call to download the app and the hotline 16781; beside it a doctor turns up where you are. The same visuals then go outdoors in Alexandria and Cairo, from unipoles and bridge billboards to street light boxes.',
    evidence: 'All eight key visuals are shown below, with details of the design system and mockups of the outdoor formats.'
  },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by my team under my creative direction.' },
  next: { slug: 'el-helw-mesh-helw', title: 'El Helw Mesh Helw' },
  sizes: window.DECK_SIZES
};
