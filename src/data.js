// FLOW — canned functional beverages. Launch range: three drinks.
// Each pulled from a real tradition, reformulated clean.

export const PRODUCTS = [
  {
    id: 'taro',
    name: 'Taro Latte',
    tagline: 'Taiwan’s purple classic, reformulated.',
    origin: 'Taro root has anchored Taiwanese tea houses for generations, mashed into latte and bubble tea long before the West caught on. We kept the ritual and the colour, and dropped the sugar load that usually comes with it.',
    accent: '#9B92B8',      // dusty lavender
    wash: 'rgba(155, 146, 184, 0.10)',
    img: '/assets/can-sleep.jpg',
    benefits: [
      'Resistant starch and fibre that feed a healthier gut',
      'Naturally creamy, nutty and genuinely refreshing',
      'Slow-release carbohydrate, no sugar spike',
    ],
    ingredients: [
      { name: 'Taro Root', dose: '600mg', note: 'Rich in resistant starch, a prebiotic that feeds good gut bacteria.' },
      { name: 'Inulin Fibre', dose: '3g', note: 'Adds prebiotic load and a smooth, creamy body without dairy.' },
      { name: 'Oat Base', dose: '—', note: 'A light plant-milk base for the signature latte texture.' },
    ],
  },
  {
    id: 'matcha',
    name: 'Matcha',
    tagline: 'A thousand years of calm focus.',
    origin: 'Powdered tea began in Tang dynasty China and was perfected in Japan’s Zen monasteries, hand-whisked in the tea ceremony for nearly a thousand years. Shade-grown, stone-ground, and far more than a colour trend.',
    accent: '#8B9B82',      // sage
    wash: 'rgba(139, 155, 130, 0.10)',
    img: '/assets/can-focus.jpg',
    benefits: [
      'Dense in catechin antioxidants, especially EGCG',
      'L-theanine delivers calm, sustained focus',
      'Clean energy with none of the coffee crash',
    ],
    ingredients: [
      { name: 'Ceremonial Matcha', dose: '2g', note: 'First-harvest, shade-grown leaf, stone-ground to a fine powder.' },
      { name: 'L-Theanine', dose: '200mg', note: 'The amino acid behind matcha’s calm, alert state of mind.' },
      { name: 'Natural Caffeine', dose: '60mg', note: 'A gentle, even lift from the leaf itself, no synthetics.' },
    ],
  },
  {
    id: 'mushroom',
    name: 'Mushroom Coffee',
    tagline: 'The ritual, without the jitter.',
    origin: 'Born of necessity in wartime Finland and rooted in centuries of Eastern medicine, mushroom coffee pairs the ritual of a good brew with adaptogens that take the edge off. Smoother, gentler, and easier on the gut.',
    accent: '#C9A86A',      // ochre / earthy
    wash: 'rgba(201, 168, 106, 0.10)',
    img: '/assets/can-gut.jpg',
    benefits: [
      'Lion’s Mane for focus and cognitive clarity',
      'Chaga adds immune and antioxidant support',
      'Less acidic than coffee, kinder on digestion',
    ],
    ingredients: [
      { name: 'Arabica Coffee', dose: '90mg', note: 'A smooth single-origin base with measured caffeine.' },
      { name: 'Lion’s Mane', dose: '500mg', note: 'A functional mushroom studied for focus and nerve health.' },
      { name: 'Chaga Extract', dose: '300mg', note: 'Dense in antioxidants for everyday immune support.' },
    ],
  },
];

export const CHANNELS = [
  { name: 'Zepto', live: true },
  { name: 'Blinkit', live: true },
  { name: 'Swiggy Instamart', live: true },
  { name: 'flow.in', live: true },
  { name: 'Nykaa', live: false, when: 'Q3 2026' },
  { name: 'Reliance Fresh', live: false, when: 'Q4 2026' },
];
