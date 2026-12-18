/* Andalusia Clinics, Roushdy and Maadi — deck content. Source: Maged's Behance project 193527733 (intro text, section captions, the images).
   Colours from the key visuals: the green room as the ground, the orange elevator as the accent. */
window.DECK = {
  slug: 'clinics-roushdy-maadi',
  title: 'Andalusia Clinics, Roushdy and Maadi',
  brand: 'Andalusia Clinics',
  kind: 'Launch campaign',
  year: '2024',
  theme: { bg: '#0B2011', bg2: '#14321D', ink: '#F6F1E4', accent: '#E8742A', accentHi: '#F6A458', accentText: '#F6A458', onAccent: '#2A1205', glow2: '#57B55A' },
  line: { ar: 'مكان واحد لصحة العيلة' },
  subAr: 'الآن في رشدي والمعادي',
  sub: 'One place for the family’s health. One family, six rooms, each in a single colour.',
  hero: { bg: ['04', '06', '03', '05'] },
  chips: [['2024'], ['6', 'scenes'], ['Roushdy · Maadi'], ['Outdoor · Social']],
  idea: {
    mean: 'One place for the family’s health.',
    lead: 'A family walks into Andalusia Clinics, and every member finds a room made for them. From pediatrics to geriatrics, from health to wellness: the whole offer in one picture of one family.',
    steps: [
      { l: 'The challenge', t: 'Show comprehensive healthcare with specialised clinics, for every age, in two branches: Roushdy and Maadi.' },
      { l: 'The idea', hot: true, t: 'One family, one place. Each member stands for an age group and a health need, in a room painted a single colour.' },
      { l: 'What was made', t: 'Six built sets, photographed in studio, then carried to billboards, street posters, social posts, stories and the Facebook cover.' },
      { l: 'Where it ran', t: 'Outdoor billboards and street posters, Instagram and Facebook.' }
    ]
  },
  sections: [
    { id: 'visuals', label: 'Key visuals', type: 'rail', title: ['Six rooms, ', 'one family.'], items: [
      { f: '03', cap: 'The green room' },
      { f: '04', cap: 'The elevator · the whole family' },
      { f: '05', cap: 'The red room' },
      { f: '06', cap: 'The blue room' },
      { f: '07', cap: 'The peach room' },
      { f: '08', cap: 'The mint room' }
    ] },
    { id: 'outdoor', label: 'Outdoor', type: 'wall', title: ['Outdoor ', 'billboards.'], backdrop: '17', groups: [
      { h: 'Billboards', n: 'Mockups · 7', per: 3.3, perSmall: 1.6, items: [
        { f: '09', cap: 'Billboard mockup · Roushdy' }, { f: '10', cap: 'Billboard mockup · Maadi' }, { f: '11', cap: 'Billboard mockup · Roushdy' },
        { f: '12', cap: 'Billboard mockup · Maadi' }, { f: '13', cap: 'Billboard mockup · Maadi' }, { f: '14', cap: 'Billboard mockup · Maadi' },
        { f: '17', cap: 'Billboard mockup · the family' }
      ] },
      { h: 'Street posters', n: 'Mockups · 2', per: 2.9, perSmall: 1.5, items: [
        { f: '15', cap: 'Street poster mockup' }, { f: '16', cap: 'Street poster mockup' }
      ] },
      { h: 'In reality', n: 'Photographs · 9', per: 3.6, perSmall: 1.4, items: [
        { f: '23', cap: 'In reality · street poster' }, { f: '25', cap: 'In reality · street poster' }, { f: '26', cap: 'In reality · billboard' },
        { f: '27', cap: 'In reality · billboard' }, { f: '28', cap: 'In reality · street poster' }, { f: '29', cap: 'In reality · street poster' },
        { f: '30', cap: 'In reality · street poster' }, { f: '31', cap: 'In reality · street poster' }, { f: '32', cap: 'In reality · street poster' }
      ] }
    ] },
    { id: 'social', label: 'Social', type: 'wall', title: ['Posts, stories, ', 'the cover.'], groups: [
      { h: 'Social media posts', n: 'Feed', per: 3.9, perSmall: 1.98, items: [
        { f: '18', cap: 'Social media posts' }, { f: '19', cap: 'Social media posts' }
      ] },
      { h: 'Stories and the page cover', n: '9:16 · cover', per: 3, perSmall: 1.2, items: [
        { f: '20', cap: 'Social media stories' }, { f: '21', cap: 'Facebook page cover' }
      ] }
    ] },
    { id: 'making', label: 'Making of', type: 'wall', title: ['Behind ', 'the scenes.'], note: 'Every room was built and painted, then lit and photographed in studio.', groups: [
      { per: 3.2, perSmall: 1.5, items: [
        { f: '33', cap: 'Behind the scenes · the elevator' }, { f: '37', cap: 'Behind the scenes · the peach room' },
        { f: '38', cap: 'Behind the scenes · the peach room' }, { f: '40', cap: 'Behind the scenes · the blue room' },
        { f: '43', cap: 'Behind the scenes · the red room' }
      ] }
    ] }
  ],
  close: { note: 'Now in Roushdy and Maadi.', backdrop: '04' },
  /* 018 · executive overview, shown after the hero. Every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare · Andalusia Clinics',
    scope: 'Launch campaign for two branches: outdoor, Instagram and Facebook',
    challenge: 'Show comprehensive healthcare with specialised clinics, for every age, in two branches: Roushdy and Maadi.',
    decisionLabel: 'The idea',
    decision: 'One family, one place. Each member stands for an age group and a health need, in a room painted a single colour.',
    execution: 'Six built sets, photographed in studio, then carried to billboards, street posters, social posts and stories.',
    evidence: 'The six scenes, the outdoor, the social pieces and the making-of are shown below.'
  },
  credit: { role: 'Art Director: Maged El-Gohary', team: 'Made with his team.' },
  next: { slug: 'campaign', title: 'Don’t Waste Your Day' },
  sizes: window.DECK_SIZES
};
