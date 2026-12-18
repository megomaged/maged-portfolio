/* The Danger of Antibiotics — deck content. Source: Maged's Behance project 213190613 (project text + the images).
   The project has no Arabic campaign line on its visuals, so the English title is the line.
   Colours from the key visuals: the dark living room, the lamp's amber, the organs' red. */
window.DECK = {
  slug: 'antibiotics',
  title: 'The Danger of Antibiotics',
  brand: 'Andalusia Hospitals',
  kind: 'Awareness series',
  year: '2024',
  theme: { bg: '#0B0705', bg2: '#1B110B', ink: '#F3E6D0', accent: '#E0963A', accentHi: '#F6C36B', accentText: '#F6C36B', onAccent: '#2A1708', glow2: '#9C3F30' },
  line: { en: 'The Danger of Antibiotics' },
  sub: 'An awareness series told by six characters: the organs of the body, at home in their armchairs.',
  hero: { bg: ['12', '08', '14', '11'] },
  chips: [['2024'], ['6', 'characters'], ['7', 'scenes'], ['AI character design · Film']],
  idea: {
    lead: 'Antibiotics are powerful medicines, and misusing them has consequences. Resistance makes infections harder to treat, and the beneficial bacteria in the body are harmed. The message is simple: use them responsibly, and only when a doctor prescribes them.',
    steps: [
      { l: 'The challenge', t: 'Antibiotic resistance is a danger nobody can see. It had to be given a face people would listen to.' },
      { l: 'The idea', hot: true, t: 'Let the body speak for itself. Each organ becomes a character, sitting in an armchair in a quiet living room.' },
      { l: 'How it was made', t: 'The characters were designed with AI tools. Each actor was filmed individually, and the performance was carried to the character in Runway. Editing, colour grading and motion were finished in Adobe tools.' },
      { l: 'What came out', t: 'Six characters, their scenes, and video episodes for Andalusia Hospitals.' }
    ]
  },
  sections: [
    { id: 'visuals', label: 'Characters', type: 'rail', title: ['Six organs, ', 'six characters.'], items: [
      { f: '02', cap: 'The heart' },
      { f: '03', cap: 'The liver' },
      { f: '04', cap: 'The stomach' },
      { f: '05', cap: 'The lungs' },
      { f: '06', cap: 'The intestines' },
      { f: '07', cap: 'The shield' }
    ] },
    { id: 'scenes', label: 'Scenes', type: 'wall', title: ['One living room, ', 'after dark.'], backdrop: '10', groups: [
      { per: 3.5, perSmall: 1.8, items: [
        { f: '08', cap: 'Scene · the stomach' },
        { f: '09', cap: 'Scene · the shield' },
        { f: '10', cap: 'Scene · the heart, standing' },
        { f: '11', cap: 'Scene · the intestines' }
      ] },
      { per: 5.3, perSmall: 1.8, items: [
        { f: '12', cap: 'Scene · the heart' },
        { f: '13', cap: 'Scene · the liver' },
        { f: '14', cap: 'Scene · the lungs' }
      ] }
    ] },
    { id: 'making', label: 'Making of', type: 'wall', title: ['Behind ', 'the scenes.'], note: 'Filming the actors, one at a time.', groups: [
      { per: 3.5, perSmall: 1.8, items: [
        { f: '15', cap: 'Behind the scenes' },
        { f: '16', cap: 'Behind the scenes' },
        { f: '17', cap: 'Behind the scenes' },
        { f: '18', cap: 'Behind the scenes' }
      ] }
    ] }
  ],
  close: { note: 'Always use antibiotics responsibly, and only when prescribed by a doctor.', backdrop: '09' },
  /* 018 · executive overview, shown after the hero. Every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare · Andalusia Hospitals',
    scope: 'Awareness series: six characters, their scenes and video episodes',
    challenge: 'Antibiotic resistance is a danger nobody can see. It had to be given a face people would listen to.',
    decisionLabel: 'The idea',
    decision: 'Let the body speak for itself. Each organ becomes a character, sitting in an armchair in a quiet living room.',
    execution: 'The characters were designed with AI tools. Each actor was filmed individually, and the performance was carried to the character.',
    evidence: 'The six characters, their scenes and the making-of are shown below.'
  },
  credit: { role: 'Group Art Director: Maged El-Gohary', team: 'Made with his team.' },
  next: { slug: 'emergency', title: 'Emergency Campaign' },
  sizes: window.DECK_SIZES
};
