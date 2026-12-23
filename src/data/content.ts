// ---------------------------------------------------------------------------
// MARK BLANCO — central content file
// Edit copy, chapter labels, image paths and the Telegram destination here.
// ---------------------------------------------------------------------------

export const site = {
  brand: 'MARK BLANCO',
  descriptor: 'Sports & Esports Analytics',
  tagline: 'Research. Probability. Transparency.',
  author: 'Mark Blanco',
  telegramUrl: 'https://t.me/MarcBlanco2015',
  telegramHandle: '@MarcBlanco2015',
  ageNotice: '18+ ONLY',
  title: 'MARK BLANCO — Sports & Esports Analytics',
  description:
    'A research-led look at sports and esports markets — and an honest conversation about the difference between chance and analysis. For adults 18+.',
};

export const telegramCta = {
  label: 'Message me on Telegram',
  eyebrow: 'Telegram · Direct message',
  bars: {
    comparison: {
      kicker: 'May tanong?',
      text: 'Kung may tanong ka tungkol sa chance, research, at risks, message mo ako sa Telegram.',
    },
    approach: {
      kicker: 'Want to see the process?',
      text: 'Kung gusto mong malaman kung paano ginagawa ang analysis bago mag-bet, mag-usap tayo.',
    },
    analyst: {
      kicker: 'Direct na usapan',
      text: 'Walang hype. Kung may tanong ka tungkol sa process o sa setup, message mo ako.',
    },
    transparency: {
      kicker: 'Questions are welcome',
      text: 'Kung may gusto kang linawin bago ka mag-desisyon, message mo ako sa Telegram.',
    },
  },
};

export type NavItem = {
  label: string;
  href: string;
  chapter: string;
  meta: string;
};

export const navItems: NavItem[] = [
  { label: 'HOME', href: '#chapter-01', chapter: '01', meta: 'The Hook' },
  { label: 'THE DIFFERENCE', href: '#chapter-03', chapter: '03', meta: 'Chance vs. Research' },
  { label: 'OUR APPROACH', href: '#chapter-04', chapter: '04', meta: 'The Process' },
  { label: 'ABOUT', href: '#chapter-05', chapter: '05', meta: 'The Analyst' },
  { label: 'PA-BET', href: '#chapter-07', chapter: '07', meta: 'How it works & Telegram' },
];

export type Chapter = {
  number: string;
  id: string;
  label: string;
  shortLabel: string;
};

export const chapters: Chapter[] = [
  { number: '01', id: 'chapter-01', label: 'The Hook', shortLabel: 'Hook' },
  { number: '02', id: 'chapter-02', label: 'The Cycle', shortLabel: 'Cycle' },
  { number: '03', id: 'chapter-03', label: 'The Difference', shortLabel: 'Difference' },
  { number: '04', id: 'chapter-04', label: 'The Process', shortLabel: 'Process' },
  { number: '05', id: 'chapter-05', label: 'The Analyst', shortLabel: 'Analyst' },
  { number: '06', id: 'chapter-06', label: 'Transparency', shortLabel: 'Honesty' },
  { number: '07', id: 'chapter-07', label: 'Pa-Bet & Contact', shortLabel: 'Pa-Bet' },
];

export const hero = {
  chapterLabel: 'Chapter 01',
  eyebrow: 'A note for the once-curious',
  headlineLines: ['HANGGANG KAILAN', 'KA MAGHAHABOL', 'NG TALO?'],
  accentWords: ['TALO?'],
  paragraphs: [
    'Ilang beses mo nang sinabi sa sarili mo na babawi ka sa susunod?',
    'One more spin. One more deposit. One more chance.',
    'Pero ilang beses mo nang sinubukan, at ilang beses ka na ring natalo?',
  ],
  meta: ['Sports & Esports Analytics', 'Philippines', '18+ Only'],
  scrollLabel: 'Scroll to begin',
  badgeText: 'SCROLL TO DISCOVER • RESEARCH OVER GUESSWORK • ',
  image: '/images/hero.jpg',
  imageAlt: 'A man sitting alone at a laptop in a dark room, lit by the glow of the screen',
};

export const cycle = {
  chapterLabel: 'Chapter 02',
  kicker: 'The Cycle',
  headlineLead: 'ONE MORE',
  headlineWords: ['SPIN.', 'DEPOSIT.'],
  steps: [
    {
      index: '01',
      kicker: 'The Win',
      text: 'Nanalo ka ng konti, gusto mo pang dagdagan.',
    },
    {
      index: '02',
      kicker: 'The Loss',
      text: 'Natalo ka, gusto mong bumawi.',
    },
    {
      index: '03',
      kicker: 'The Return',
      text: 'Nag-deposit ka ulit dahil iniisip mong baka sa susunod, makuha mo na lahat ng nawala.',
    },
  ],
  closingKicker: 'The Hardest Part',
  closing: 'Sometimes, the hardest thing is knowing when to stop.',
  image: '/images/cycle.jpg',
  imageAlt: 'Two people seated in front of a row of slot machines in a dim casino',
  detailImage: '/images/cycle-detail.jpg',
  detailImageAlt: 'A player at a slot machine in a dimly lit casino',
};

export const comparison = {
  chapterLabel: 'Chapter 03',
  kicker: 'The Difference',
  headlineLines: ['HINDI PARE-PAREHO', 'ANG MGA BETTING', 'MARKET.'],
  accentWords: ['PARE-PAREHO'],
  dividerMark: '≠',
  dividerCaption: 'Two different worlds',
  left: {
    tag: 'Side A — Casino',
    kicker: 'House Advantage',
    title: 'SLOTS / BACCARAT / BLACKJACK',
    image: '/images/casino.jpg',
    imageAlt: 'People playing slot machines inside a warmly lit casino',
    items: [
      'Casino games have mathematical house advantages.',
      'Outcomes cannot be reliably predicted through ordinary sports-style research.',
      'Previous losses do not increase the chance of winning the next round.',
    ],
  },
  right: {
    tag: 'Side B — Sport',
    kicker: 'Research-Led',
    title: 'SPORTS / ESPORTS ANALYSIS',
    image: '/images/stadium.jpg',
    imageAlt: 'A floodlit football stadium at night',
    secondaryImages: [
      { src: '/images/approach-basketball.jpg', alt: 'Basketball hoop under a night sky' },
      { src: '/images/approach-esports.jpg', alt: 'Esports players competing at a row of gaming stations' },
    ],
    items: [
      'Team and player statistics.',
      'Recent performance.',
      'Head-to-head records.',
      'Matchup evaluation.',
      'Odds and implied probability.',
      'Research-based assessment.',
    ],
  },
  closingLabel: 'The Takeaway',
  closing:
    'Sports analysis provides information that can help evaluate a betting market. However, sports betting is still gambling. Analysis does not guarantee a winning result.',
};

export const approach = {
  chapterLabel: 'Chapter 04',
  kicker: 'The Process',
  headlineLines: ['HINDI BASTA HULA.', 'MAY PROCESS.'],
  accentWords: ['HULA.'],
  intro:
    'Every market gets the same treatment: understand the matchup, test the numbers, question the price, and respect the risk.',
  closing: 'A process, not a promise.',
  mainImage: '/images/approach-main.jpg',
  mainImageAlt: 'An analyst working at a desk with multiple monitors glowing in a dark room',
  sideImage: '/images/approach-arena.jpg',
  sideImageAlt: 'Rows of gaming computers in an esports arena',
  items: [
    {
      number: '01',
      title: 'MATCHUP RESEARCH',
      copy: 'Sinusuri ang strengths, weaknesses, at recent performances ng bawat team.',
      image: '/images/approach-esports.jpg',
      imageAlt: 'Esports team competing at a tournament',
    },
    {
      number: '02',
      title: 'STATISTICAL ANALYSIS',
      copy: 'Evaluating historical performance, player statistics, and relevant match data.',
      image: '/images/approach-basketball.jpg',
      imageAlt: 'Basketball hoop illuminated at night',
    },
    {
      number: '03',
      title: 'ODDS EVALUATION',
      copy: 'Comparing market-implied probabilities with independent assessments.',
      image: '/images/stadium.jpg',
      imageAlt: 'Floodlit football stadium at night',
    },
    {
      number: '04',
      title: 'RISK AWARENESS',
      copy: 'Understanding uncertainty, potential losses, and when a market is not worth pursuing.',
      image: '/images/approach-main.jpg',
      imageAlt: 'Analyst workstation with multiple screens in a dark room',
    },
  ],
};

export const analyst = {
  chapterLabel: 'Chapter 05',
  kicker: 'The Analyst',
  name: 'Mark Blanco',
  role: 'Sports & Esports Analyst',
  headlineLines: ['BEHIND EVERY', 'ANALYSIS, THERE', 'IS A PROCESS.'],
  accentWords: ['PROCESS.'],
  // Mark's own portrait (4:5 crop).
  image: '/images/analyst.jpg',
  imageAlt: 'Portrait of Mark Blanco, sports and esports analyst',
  imageCaption: 'Research-led. Accountable.',
  paragraphs: [
    "I've spent years studying sports and esports matchups, analyzing available statistics, and evaluating betting odds.",
    'My approach is built around research, probability, and understanding the game rather than relying on random guesses.',
    'Every prediction can be wrong. Transparency and accountability matter.',
  ],
  pullQuote: 'Every prediction can be wrong.',
  meta: [
    { label: 'Based in', value: 'Philippines' },
    { label: 'Focus', value: 'Football · Basketball · Esports' },
    { label: 'Method', value: 'Research · Probability · Risk' },
  ],
  signature: 'Mark Blanco',
  watermark: 'PROCESS',
};

export const transparency = {
  chapterLabel: 'Chapter 06',
  kicker: 'Transparency',
  headlineLines: ['NO GUARANTEED WINS.', 'NO FALSE PROMISES.'],
  accentLines: [1],
  ticker: ['NO GUARANTEED WINS', 'NO FALSE PROMISES', 'RESEARCH OVER GUESSWORK', '18+ ONLY'],
  lead: 'Sports betting involves risk. Kahit gaano ka-intensive ang research, walang siguradong panalo.',
  statements: [
    'Historical performance does not guarantee future results.',
    'Do not chase losses, borrow money to gamble, or risk money needed for daily expenses.',
  ],
  policyLabel: 'What you will never see here',
  policyItems: [
    'Guaranteed win rates.',
    'Fabricated profit screenshots.',
    'Invented client stories or recovery claims.',
  ],
  ageMark: '18+',
  feedback: {
    label: 'Client feedback',
    heading: ['WHAT CLIENTS', 'SAY.'],
    accentWords: ['SAY.'],
    note: 'Fully anonymous. Nakatago ang identity mo at walang makakaalam kung sino ka — masked ang mga pangalan.',
    disclaimer: 'Individual experiences vary. Past feedback does not guarantee future results.',
    image: '/images/feedback-friends.jpg',
    imageAlt: 'Two Filipino men sharing a laugh on a street in Dumaguete, Philippines',
    imageCaption: 'Masked names.',
  },
  // Real client messages supplied by Mark. Names are masked for privacy.
  testimonials: [
    {
      name: 'D***L',
      tag: 'On Updates',
      quote:
        'Salamat sa pag-update palagi. At least alam ko kung ano nangyayari sa funds ko at hindi ako nangangapa. Appreciate ko yung transparency.',
    },
    {
      name: 'K***L',
      tag: 'On Transparency',
      quote:
        'Thank you! Nagustuhan ko na may bet slips at updates sa bawat galaw. Hindi lang basta sinasabi kung panalo o talo, nakikita ko rin yung records.',
    },
    {
      name: 'M***A',
      tag: 'On the Analysis',
      quote:
        'Salamat sa pag-explain ng mga games at matchups. Dati hindi talaga ako familiar sa sports betting, kaya malaking tulong yung pag-discuss mo kung paano ginagawa yung analysis.',
    },
    {
      name: 'J***N',
      tag: 'On Communication',
      quote:
        'Thank you sa patience at sa pag-reply sa questions ko. Hindi ako familiar sa ganitong setup kaya importante sa akin na malinaw lahat bago mag-start.',
    },
    {
      name: 'R***L',
      tag: 'On Profit Sharing',
      quote:
        'Salamat sa pagiging clear sa terms natin, lalo na sa hatian. Mas okay yung alam ko na agad kung paano kino-compute yung net profit at management fee.',
    },
    {
      name: 'C***S',
      tag: 'General Feedback',
      quote:
        'Overall, okay yung communication at updates. At least alam ko yung status ng funds ko at kung ano yung actual results ng mga bets.',
    },
    {
      name: 'A***E',
      tag: 'First-Time Experience',
      quote:
        'First time kong sumubok ng ganitong arrangement. Marami akong natutunan about odds, matchups, at kung gaano ka-risky ang sports betting. Thank you sa pag-guide.',
    },
    {
      name: 'B***T',
      tag: 'Honest Experience',
      quote:
        'May panalo at may talo talaga. Ang importante sa akin ay updated ako at nakikita ko yung actual records. Salamat sa pagiging transparent.',
    },
    {
      name: 'D***N',
      tag: 'Pleasantly Surprised',
      quote:
        'Boss, grabe naman! Hindi ko in-expect na ganito karami yung updates. Salamat sa pag-explain ng bawat bet.',
    },
    {
      name: 'K***O',
      tag: 'Curious About the Process',
      quote:
        'Boss, paano mo ba pinag-aaralan yung mga matches? Curious talaga ako kung paano yung process mo.',
    },
    {
      name: 'M***L',
      tag: 'Happy with Transparency',
      quote:
        'Solid boss, nakita ko lahat ng bet slips. At least hindi ako nangangapa kung ano nangyayari sa funds.',
    },
    {
      name: 'J***R',
      tag: 'First-Time Client',
      quote:
        'First time ko sa ganitong setup boss. Medyo kabado ako nung una pero appreciate ko na transparent ka sa results.',
    },
    {
      name: 'R***A',
      tag: 'On Cashouts',
      quote:
        'Boss, pwede pala mag-request ng cashout anytime? At least malinaw yung terms bago mag-start.',
    },
    {
      name: 'A***N',
      tag: 'Appreciating the Analysis',
      quote:
        'Salamat boss! Dami ko ring natutunan sa sports odds at matchups. Hindi pala basta pagpili lang ng team.',
    },
  ] as { name: string; tag: string; quote: string }[],
};

export const contact = {
  chapterLabel: 'Chapter 07',
  kicker: 'Contact',
  headlineLines: ['INTERESTED IN', 'LEARNING MORE?'],
  accentWords: ['MORE?'],
  paragraphs: [
    'Want to understand how sports and esports analysis works?',
    "Let's talk.",
  ],
  buttonLabel: 'Message me on Telegram',
  buttonNote: 'Opens Telegram in a new tab.',
  aside: 'Questions are welcome. Hype is not.',
  image: '/images/final-stadium.jpg',
  imageAlt: 'A packed football stadium glowing under floodlights at night',
};

export const offer = {
  chapterLabel: 'Chapter 07',
  kicker: 'Pa-Bet',
  meta: 'How it works',
  headlineLines: ['PAANO GUMAGANA', 'ANG PA-BET?'],
  accentWords: ['PA-BET?'],
  lead: 'May budget ka pero hindi ka familiar sa sports betting? Ako na ang bahala sa pag-analyze at pag-place ng bets.',
  intro:
    'Instead na basta maglaro sa slots or baccarat, dito sports and esports matchups ang pinag-aaralan bago tumaya. Ikaw ang magse-set ng amount at target na gusto mong ma-achieve, then pag-uusapan natin kung paano ang setup.',
  steps: [
    {
      number: '01',
      title: 'PAG-USAPAN NATIN ANG TERMS',
      text: 'Ikaw ang bahala sa starting capital at target amount. Halimbawa, may ₱10,000 ka at gusto mong mag-set ng ₱50,000 na target within one week. Pag-uusapan muna natin ang timeframe, expectations, at risks bago magsimula.',
    },
    {
      number: '02',
      title: 'AKO NA ANG BAHALA SA PAG-BET',
      text: 'Ako ang magre-research ng teams, players, matchups, at odds bago mag-place ng bets. Hindi basta random na taya. May analysis at sariling evaluation bago magdesisyon kung anong matches ang papasukan.',
    },
    {
      number: '03',
      title: 'UPDATED KA SA LAHAT NG GALAW',
      text: 'Hindi mo kailangang manghula kung saan napunta ang pera mo. May bet slips at updates ka para makita ang mga actual bets, results, at remaining balance. Kung gusto mong mag-cashout, puwede kang mag-request anytime, depende sa available balance at withdrawal conditions.',
    },
    {
      number: '04',
      title: '90/10 ANG PROFIT SHARING',
      text: "Kung magkaroon ng net profit, 90% sa'yo at 10% sa akin. Kung walang net profit, wala rin akong management fee. Clear ang hatian bago pa tayo magsimula.",
    },
  ],
  privacy: {
    label: 'Privacy first',
    heading: 'FULLY ANONYMOUS KA DITO.',
    text: 'Nakatago ang identity mo. Walang makakaalam kung sino ka — hindi ipapakita ang pangalan mo o personal na detalye mo sa ibang tao.',
  },
  risksTitle: 'Bago ka sumali, alamin mo muna ang',
  risksAccent: 'risks.',
  risks: [
    'Hindi lahat ng bets panalo. Kahit may research at analysis, walang makakapag-guarantee ng result. Puwedeng kumita, puwedeng malugi, at posible ring mawala ang buong capital.',
    'Ang target ay goal lang, hindi sure na makukuha sa loob ng napag-usapang timeframe. Only eligible adults may participate. Huwag gamitin ang perang pang-araw-araw o perang hiniram para dito.',
  ],
  ctaKicker: 'Ready to talk terms?',
  ctaHeading: "Message me on Telegram and let's discuss the setup.",
  ctaLabel: 'Message me on Telegram',
};

export const footer = {
  brand: 'MARK BLANCO',
  title: 'SPORTS & ESPORTS ANALYTICS',
  tagline: 'Research. Probability. Transparency.',
  age: '18+ ONLY',
  disclaimer:
    'Sports betting involves financial risk. This service is not a gambling addiction treatment or a method of recovering previous losses.',
  credit: 'Select photography via Pexels.',
};
