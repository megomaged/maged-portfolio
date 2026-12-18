/* Emergency Campaign, Andalusia Health — deck content. Source: Maged's Behance project 200288721 (insight + idea text on the first board, the images).
   Colours from the key visuals: the warm brown rooms, the sand of the boards, the red of the «طوارئ أندلسية» tag. */
window.DECK = {
  slug: 'emergency',
  title: 'Emergency Campaign',
  brand: 'Andalusia Hospitals',
  kind: 'Emergency campaign',
  year: '2024',
  theme: { bg: '#1E0F0A', bg2: '#2D1910', ink: '#F7E9D7', accent: '#D93A18', accentHi: '#E8502A', accentText: '#E2B185', onAccent: '#FFFFFF', glow2: '#C4956A' },
  line: { ar: 'دايمًا في ضهرك' },
  subAr: 'طوارئ أندلسية',
  sub: 'Always at your back. The emergency doctor, already standing behind the people it happens to.',
  hero: { bg: ['04', '12', '08'] },
  chips: [['2024'], ['3', 'situations'], ['3', 'key visuals'], ['Billboards · Social · Film']],
  idea: {
    mean: 'Always at your back.',
    lead: 'Andalusia Hospitals Emergency is with you at all times. All you have to do is call the hotline to find us in front of you.',
    steps: [
      { l: 'The insight', t: 'Emergencies come out of ordinary days: an accident on the road, a child’s fall at home, a stroke or a heart problem.' },
      { l: 'The idea', hot: true, t: 'Take those everyday situations and put the emergency doctor in the picture, right behind the person. Already there.' },
      { l: 'What was made', t: 'Three key visuals on three sets: the grandmother’s living room, the family home and the roadside with the ambulance. Close crops, social posts and films.' },
      { l: 'Where it ran', t: 'On billboards and street posters, on Facebook, and on video.' }
    ]
  },
  sections: [
    { id: 'visuals', label: 'Key visuals', type: 'rail', title: ['Three situations, ', 'one doctor.'], items: [
      { f: '04', cap: 'Heart attacks and strokes · at home' },
      { f: '08', cap: 'Children’s emergencies · at home' },
      { f: '12', cap: 'Road accidents · on the roadside' }
    ] },
    { id: 'details', label: 'Details', type: 'wall', title: ['Up close, ', 'in the frame.'], backdrop: '08', groups: [
      { per: 5, items: [{ v: '02', cap: 'The three scenes, animated', chip: 'Loop' }] },
      { per: 3, perSmall: 2, items: [
        { f: '05', cap: 'Detail · the football' }, { f: '06', cap: 'Detail · the living room wall' }, { f: '07', cap: 'Detail · the grandmother' },
        { f: '09', cap: 'Detail · the family home' }, { f: '10', cap: 'Detail · the lamp' }, { f: '11', cap: 'Detail · the child' },
        { f: '13', cap: 'Detail · the helmet' }, { f: '14', cap: 'Detail · the doctor’s hand' }, { f: '15', cap: 'Detail · the ambulance' }
      ] }
    ] },
    { id: 'outdoor', label: 'Outdoor', type: 'wall', title: ['On the ', 'street.'], groups: [
      { h: 'Billboards', n: 'Mockups · 5', per: 3.6, perSmall: 1.8, items: [
        { f: '17', cap: 'Billboard mockup · heart attacks' }, { f: '18', cap: 'Billboard mockup · children' },
        { f: '19', cap: 'Billboard mockup · road accidents' }, { f: '20', cap: 'Billboard mockup · children’s emergencies' }, { f: '21', cap: 'Billboard mockup · heart attacks' }
      ] },
      { h: 'On site', n: 'Photographs · 9', per: 3.4, perSmall: 1.5, items: [
        { f: '22', cap: 'On site · highway billboards' }, { f: '23', cap: 'On site · billboard' }, { f: '24', cap: 'On site · building wrap' },
        { f: '25', cap: 'On site · street poster' }, { f: '26', cap: 'On site · street poster' }, { f: '27', cap: 'On site · billboard' },
        { f: '28', cap: 'On site · street poster' }, { f: '29', cap: 'On site · billboard at night' }, { f: '30', cap: 'On site · street poster at night' }
      ] }
    ] },
    { id: 'social', label: 'Social', type: 'wall', title: ['In the ', 'feed.'], groups: [
      { per: 4, perSmall: 2, items: [{ f: '32', cap: 'Social media posts' }, { f: '33', cap: 'Social media posts' }] }
    ] },
    { id: 'making', label: 'Making of', type: 'wall', title: ['Behind ', 'the scene.'], groups: [
      { h: 'The sets', n: 'Built · 3', per: 4.6, perSmall: 1.5, items: [
        { f: '44', cap: 'Set · the grandmother’s living room' }, { f: '46', cap: 'Set · the family home' }, { f: '38', cap: 'Set · the roadside' }
      ] },
      { h: 'The cast', n: 'Portraits', per: 4, perSmall: 2, items: [
        { f: '36', cap: 'Cast portrait' }, { f: '37', cap: 'Cast portrait' }, { f: '39', cap: 'Cast portrait' },
        { f: '41', cap: 'Cast portrait' }, { f: '42', cap: 'Cast portrait' }, { f: '43', cap: 'Cast portrait' }
      ] }
    ] }
  ],
  close: { note: 'All you have to do is call the hotline to find us in front of you.', backdrop: '12' },
  /* 018 · executive overview, shown after the hero. Every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare · Andalusia Hospitals',
    scope: 'Emergency campaign: billboards and street posters, Facebook and video',
    challenge: 'Emergencies come out of ordinary days: an accident on the road, a child’s fall at home, a stroke or a heart problem.',
    decisionLabel: 'The idea',
    decision: 'Take those everyday situations and put the emergency doctor in the picture, right behind the person. Already there.',
    execution: 'Three key visuals on three sets: the grandmother’s living room, the family home and the roadside with the ambulance.',
    evidence: 'The key visuals, the outdoor, the social pieces and the making-of are shown below.'
  },
  credit: { role: 'Execution Art Director: Maged El-Gohary', team: 'Made with his team.' },
  next: { slug: 'clinics-roushdy-maadi', title: 'Andalusia Clinics, Roushdy and Maadi' },
  sizes: window.DECK_SIZES
};
