/* Eid — deck content (ticket 020).
   Source: the film itself, 02_site/public/media/films/eid.mp4 (0:50, 1280x720), sent by Maged as his Eid campaign.
   Every picture is a frame of that film (_ops/scripts/020_assets.py).
   The Arabic lines written on screen, in order: «هل لاحظت الصبح اليوم؟ من أيقظنا للتبكير؟ من راعانا كالعصافير؟
   أمي أمي ما لها نظير. خبطة باب، كوية ثوب، لقمة حب تملأ قلب، سهر ليال وتعب سنين. أمي أمي ما لها نظير.
   ما لها نظير بالتأكيد. اليوم العيد!» The hero line joins the two halves of the refrain («أمي أمي» + «ما لها نظير»).
   End card: Andalusia Hospital (مستشفى أندلسية). No year: none is visible in the film. No names.
   Colours from the film: the sage green of the walls, cream paper, sunrise gold, balloon red. */
window.DECK = {
  slug: 'eid',
  title: 'Eid',
  brand: 'Andalusia Hospital',
  kind: 'Eid film',
  docKind: 'Film',
  year: '',
  theme: { light: true, bg: '#E6E9D3', bg2: '#F8F2E0', ink: '#27301F', accent: '#C2452D', accentHi: '#E0603F', accentText: '#A8371F', onAccent: '#FFFFFF', glow2: '#F0C265' },
  line: { ar: 'أمي… ما لها نظير' },
  sub: 'Eid. An illustrated film for Eid morning, written as a rhyme from the children to their mother.',
  hero: { bg: ['12', '06', '21', '19'], blur: true },
  chips: [['0:50', 'film'], ['AI animation'], ['Storybook illustration'], ['Arabic rhyme on screen']],
  idea: {
    mean: 'The Arabic title means: my mother has no equal.',
    lead: 'An Eid greeting usually shows the feast. This one looks at the person who made the morning happen.',
    steps: [
      { l: 'The challenge', t: 'Say Eid Mubarak from Andalusia Hospital with a story, not with a greeting card.' },
      { l: 'The insight', t: 'The film asks it in its first lines: did you notice the morning today? Who woke us early, who looked after us like little birds?' },
      { l: 'The decision', hot: true, t: 'Make the Eid film a tribute to the mother. Its refrain, written on screen, is «أمي أمي، ما لها نظير»: my mother has no equal.' },
      { l: 'The execution', t: 'A storybook in fifty seconds: sunrise, a hug, breakfast, an ironed dress, a plate of ka\'ak, a sleepless night. Then the gift is hers, and the children run out with balloons: «اليوم العيد!»' }
    ]
  },
  film: { src: '../../media/films/eid.mp4', poster: '19', length: '0:50', label: 'Play the film', note: 'The full film, with sound. The Arabic lines are written on screen.' },
  back: { href: '../../#/work/s/campaigns', nextLabel: 'Next presentation' },
  sections: [
    { id: 'film', label: 'Film', type: 'wall', title: ['The full ', 'film.'], groups: [] },
    { id: 'morning', label: 'The morning', type: 'rail', title: ['Did you notice ', 'the morning today?'], items: [
      { f: '01', cap: 'Sunrise: «هل لاحظت»' },
      { f: '03', cap: 'Sunlight across her face' },
      { f: '21', cap: 'The first hug of the day' },
      { f: '06', cap: 'Breakfast: «كالعصافير؟»' }
    ] },
    { id: 'mother', label: 'The mother', type: 'wall', title: ['What she does, ', 'line by line.'], note: 'Each line on screen is one small thing: an ironed dress, a bite made with love, a heart filled, sleepless nights, the tiredness of years.', backdrop: '22', groups: [
      { per: 3.4, perSmall: 1.8, items: [
        { f: '10', cap: '«كوية ثوب»: the Eid dress, ironed' },
        { f: '11', cap: '«لقمة حب»: a plate of ka\'ak' },
        { f: '12', cap: '«تملأ قلب»: balloons and a crescent' },
        { f: '22', cap: '«سهر ليال»: asleep on her shoulder' },
        { f: '13', cap: '«وتعب سنين»: beside the doctor' }
      ] }
    ] },
    { id: 'eid', label: 'The Eid', type: 'wall', title: ['Today ', 'is Eid.'], note: 'The children come with gifts. The last line on screen is «اليوم العيد!».', groups: [
      { per: 3.4, perSmall: 1.8, items: [
        { f: '23', cap: 'Two gifts, ready' },
        { f: '18', cap: 'The gift is hers: «اليوم العيد!»' },
        { f: '19', cap: 'Out to the street, with balloons' }
      ] }
    ] },
    { id: 'craft', label: 'Craft', type: 'wall', title: ['A storybook, ', 'animated with AI.'], note: 'An illustrated, storybook-style AI animation: ink outlines, soft washes of colour and warm window light in every room. Four colours hold it together: sage green, cream, sunrise gold and the red of the balloons.', groups: [
      { per: 4.6, perSmall: 2.3, items: [
        { f: '07', cap: 'Close-up: «أمي أمي»' },
        { f: '09', cap: 'Detail: the Eid bunting on the door' },
        { f: '15', cap: 'Lamp light: the bedtime story' },
        { f: '20', cap: 'End card' }
      ] }
    ] }
  ],
  close: { note: 'For every mother who makes the Eid morning.', backdrop: '12' },
  overview: {
    industry: 'Healthcare · Andalusia Hospital',
    scope: 'An Eid film, 0:50: illustrated AI animation with Arabic lines on screen',
    challenge: 'Say Eid Mubarak from Andalusia Hospital with a story, not with a greeting card.',
    decision: 'Make the Eid film a tribute to the mother. Its refrain, written on screen, is «أمي أمي، ما لها نظير»: my mother has no equal.',
    execution: 'A storybook in fifty seconds: sunrise, a hug, breakfast, an ironed dress, a plate of ka\'ak, a sleepless night, then the gift and the balloons.',
    evidence: 'The full film plays below, with frames from the story.'
  },
  credit: { role: 'Creative Director: Maged El-Gohary', team: 'Made by my team under my creative direction.' },
  next: { slug: 'fathers-day', title: 'Father\'s Day' },
  sizes: window.DECK_SIZES
};
