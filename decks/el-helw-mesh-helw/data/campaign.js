/* El Helw Mesh Helw — deck content. Source: Maged's Behance project 245459263 (text on the project boards + the images themselves).
   Colours from the key visuals: cream board ground, label green, the mustard of the wordmark. */
window.DECK = {
  slug: 'el-helw-mesh-helw',
  title: 'El Helw Mesh Helw',
  brand: 'Andalusia Health Group',
  kind: 'Awareness campaign',
  year: '2026',
  theme: { light: true, bg: '#FAF4E6', bg2: '#FFFFFF', ink: '#1F1B14', accent: '#4E6A4B', accentHi: '#5E7F4E', accentText: '#4E6A4B', onAccent: '#FFFFFF', glow2: '#F0B90B' },
  line: { ar: 'الحلو مش حلو' },
  sub: 'Sweet isn’t always sweet. A Ramadan awareness campaign about the treat that turns into a habit.',
  hero: { lock: '01' },
  chips: [['February 2026'], ['Ramadan'], ['3', 'characters'], ['3', 'statistics'], ['Billboards · Social · Podcast']],
  idea: {
    mean: 'Sweet isn’t always sweet.',
    lead: 'Food brands have long told people that «الحلو حلو»: sweet is attractive, rewarding and harmless. I flipped that promise. The campaign names no brand. It goes after the idea itself, the sugar-heavy choice that has become a daily reward.',
    steps: [
      { l: 'The challenge', t: 'In Ramadan, Iftar becomes a reward moment: bigger portions, heavier meals. Dessert stops being a treat and becomes a nightly routine, and soft drinks pass as a normal part of the table.' },
      { l: 'The idea', hot: true, t: 'Take the line everyone knows and turn it over. When sweetness becomes a habit, it stops being sweet for your health.' },
      { l: 'What was made', t: 'Three exaggerated characters, each one carrying his favourite treat on his back. Three statistic posters, animated loops, reels, stories and a podcast.' },
      { l: 'Where it ran', t: 'Launched in February 2026 with a focus on the Ramadan season: on billboards, on social media and in a podcast filmed for the campaign.' }
    ],
    facts: [
      { b: '10 million', t: 'Egyptians live with osteoporosis.' },
      { b: '1 in 5', t: 'Egyptians lives with diabetes.' },
      { b: '8.3%', t: 'of Egyptians suffer from arterial blockage.' }
    ],
    factsNote: 'As stated on the campaign posters'
  },
  sections: [
    { id: 'visuals', label: 'Key visuals', type: 'rail', title: ['Three treats, ', 'three burdens.'], items: [
      { f: '02-t1', cap: 'The soda bottle' },
      { f: '02-t2', cap: 'The main visual · الحلو مش حلو' },
      { f: '02-t3', cap: 'The dessert tray' },
      { f: '02-t4', cap: 'Statistic · osteoporosis' },
      { f: '02-t5', cap: 'Statistic · diabetes' },
      { f: '02-t6', cap: 'Statistic · arterial blockage' }
    ] },
    { id: 'motion', label: 'Motion', type: 'wall', title: ['The characters, ', 'in motion.'], note: 'Animated loops made for social media. They play silently and repeat.', groups: [
      { per: 2.2, perSmall: 1.4, items: [
        { v: '04', cap: 'The three characters, animated', chip: 'Characters' },
        { v: '06', cap: 'The statistics, animated', chip: 'Statistics' }
      ] },
      { per: 2, items: [{ v: '08', cap: 'Three reels from the campaign', chip: 'Reels' }] }
    ] },
    { id: 'social', label: 'Social', type: 'wall', title: ['Stories and ', 'a podcast.'], groups: [
      { h: 'Stories', n: '9:16 · 3', per: 2.4, perSmall: 1.8, items: [
        { f: '07-t5', cap: 'Story · «انتظرونا»' },
        { f: '07-t6', cap: 'Story · «تحديات السكر في رمضان»' },
        { f: '07-t7', cap: 'Story · «ظبط سكرك»' }
      ] },
      { h: 'The podcast', n: 'On set', per: 3, perSmall: 1.3, items: [
        { f: '07-t3', cap: 'The podcast set: a kitchen' },
        { f: '07-t1', cap: 'The podcast on the monitor' },
        { f: '07-t4', cap: 'The wordmark on set' },
        { f: '07-t2', cap: 'Behind the camera' }
      ] }
    ] },
    { id: 'outdoor', label: 'Outdoor', type: 'wall', title: ['On the ', 'street.'], groups: [
      { per: 3.2, perSmall: 1.9, items: [
        { f: '05-t1', cap: 'The billboard set: one per statistic' },
        { f: '05-t3', cap: 'Billboard, daytime' },
        { f: '05-t2', cap: 'Billboard, at night' }
      ] }
    ] }
  ],
  close: { note: 'What feels like a small treat can become a long-term burden on the body.' },
  /* 018 · executive overview, shown after the hero. Every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare · Andalusia Health Group',
    scope: 'Ramadan awareness campaign: billboards, social media and a podcast',
    challenge: 'In Ramadan, Iftar becomes a reward moment. Dessert stops being a treat and becomes a nightly routine.',
    decision: 'Take the line everyone knows, «الحلو حلو», and turn it over. The campaign names no brand. It goes after the idea itself.',
    execution: 'Three exaggerated characters, each one carrying his favourite treat on his back. Three statistic posters, animated loops, reels, stories and a podcast.',
    evidence: 'Launched in February 2026. The key visuals, the loops, the social pieces and the outdoor are shown below.'
  },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by his team.' },
  next: { slug: 'your-heart-knows', title: 'Your Heart Knows' },
  sizes: window.DECK_SIZES
};
