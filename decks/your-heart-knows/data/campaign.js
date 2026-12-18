/* Your Heart Knows — deck content. Source: Maged's Behance project 237822407 (project description + text on the boards + the images).
   Colours from the key visuals: the navy room, the red ceiling and the red line pill. */
window.DECK = {
  slug: 'your-heart-knows',
  title: 'Your Heart Knows',
  brand: 'Andalusia Hospitals',
  kind: 'Heart-health campaign',
  year: '2025',
  theme: { bg: '#0A111C', bg2: '#131F33', ink: '#FDFFF8', accent: '#D81F26', accentHi: '#F0444A', accentText: '#FF7A72', onAccent: '#FFFFFF', glow2: '#E08A3C' },
  line: { ar: 'قلبك دليلك!' },
  subAr: 'صحة قلبك... بين إيديك',
  sub: 'Your heart knows. A heart-health campaign that puts pleasure and danger in a single frame.',
  hero: { bg: ['01-a', '01-c', '01-b'], blur: true },
  chips: [['2025'], ['3', 'key visuals'], ['2', 'phases'], ['Billboards · Social']],
  idea: {
    mean: 'Your heart knows. Its health is in your hands.',
    lead: 'People already know their habits can harm them, and knowing is not enough. So the campaign lets them see it: the hand that feeds the habit is the hand that can stop it.',
    steps: [
      { l: 'The challenge', t: 'Fast food, smoking and stress work on the heart quietly. A conventional health-education tone is easy to ignore.' },
      { l: 'The idea', hot: true, t: 'You hold the cause, and the cure, in your own hands.' },
      { l: 'What was made', t: 'Three key visuals, one for each habit: a cigarette, a burger, a desk of work. A giant hand holds the temptation over a person in a quiet room. Red for urgency, blue for calm.' },
      { l: 'Where it ran', t: 'Phase one on billboards and street posters. Phase two on social media, where each visual ends with «المهم إنك عرفت».' }
    ]
  },
  sections: [
    { id: 'visuals', label: 'Key visuals', type: 'rail', title: ['Three habits, ', 'one hand.'], items: [
      { f: '01-a', cap: 'Key visual · smoking' },
      { f: '01-b', cap: 'Sub visual · stress' },
      { f: '01-c', cap: 'Sub visual · fast food' }
    ] },
    { id: 'outdoor', label: 'Outdoor', type: 'wall', title: ['Phase one: ', 'the street.'], groups: [
      { per: 3.3, perSmall: 1.8, items: [
        { f: '02-b', cap: 'Billboard · smoking' },
        { f: '02-a', cap: 'Street posters · the three visuals' },
        { f: '02-c', cap: 'Bus shelters at night' },
        { f: '02-t1', cap: 'Billboards on site' },
        { f: '02-t2', cap: 'Billboards and street posters on site' }
      ] }
    ] },
    { id: 'social', label: 'Social', type: 'wall', title: ['Phase two: ', 'the feed.'], note: 'The same three rooms, blurred behind one sentence: «المهم إنك عرفت». What matters is that now you know.', groups: [
      { per: 3.3, perSmall: 1.8, items: [
        { f: '03-a', cap: 'The three posts in the feed' },
        { f: '03-b', cap: 'Post · smoking' },
        { f: '03-c', cap: 'Post · fast food' },
        { f: '03-d', cap: 'Post · stress' }
      ] }
    ] }
  ],
  close: { note: 'The purpose was not to frighten, but to wake people up.', backdrop: '02-c' },
  /* 018 · executive overview, shown after the hero. Every line is cut from this deck's own copy; My role is read from credit.role. */
  overview: {
    industry: 'Healthcare · Andalusia Hospitals',
    scope: 'Heart-health campaign in two phases: billboards and street posters, then social media',
    challenge: 'Fast food, smoking and stress work on the heart quietly. A conventional health-education tone is easy to ignore.',
    decision: 'Let people see it: the hand that feeds the habit is the hand that can stop it.',
    execution: 'Three key visuals, one for each habit: a cigarette, a burger, a desk of work. Red for urgency, blue for calm.',
    evidence: 'Both phases are shown below: the three key visuals, the outdoor and the social pieces.'
  },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by his team.' },
  next: { slug: 'antibiotics', title: 'The Danger of Antibiotics' },
  sizes: window.DECK_SIZES
};
