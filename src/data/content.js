export const INK = {
  ember: ['#d8500c', '#ff8a4c'],
  lime: ['#5f8700', '#c6f432'],
};

export const STATS = [
  ['48', 'projects since 2016'],
  ['3', 'people, no account managers'],
  ['0', 'templates used'],
  ['1 day', 'typical first reply'],
];

export const CAPS = [
  'Brand identity',
  'Websites',
  'Motion',
  'Type design',
  'Packaging',
  'Print',
  'Illustration',
  'Figma',
  'Glyphs',
  'After Effects',
  'Hand-coded HTML & CSS',
  'CMS handover',
];

export const PROJECTS = [
  {
    id: 'marrow',
    cat: ['identity', 'web'],
    size: 'w4',
    title: 'Marrow & Co. bakery',
    tag: 'Identity + web',
    year: 2025,
    role: 'Naming, identity and an ordering site',
    sw: ['#c9622f', '#f1dcb8', '#2a1d14'],
    blurb: 'A name, a wordmark cut from the shape of a rolling pin, and an ordering site that works on a flour-covered phone.',
    specs: [
      'Wordmark drawn from a rolling-pin silhouette',
      'Three-colour palette: crust, crumb, char',
      'Ordering site in plain HTML, CSS and a little JavaScript',
      'Tap targets sized for gloved or floury thumbs',
    ],
    outcomes: [
      'Online orders grew from 12% to 41% of weekly sales in four months',
      'The site loads in under a second on a 4G connection',
      'Staff update the menu themselves with a one-page guide',
    ],
  },
  {
    id: 'tidewrack',
    cat: ['identity'],
    size: 'tall',
    title: 'Tidewrack',
    tag: 'Type design',
    year: 2025,
    role: 'Custom typeface',
    glyph: 'Rg',
    blurb: 'A typeface for a coastal cleanup charity, drawn from found rope and driftwood.',
    specs: [
      'Two weights and an italic, 380 glyphs',
      'Letterforms traced from knotted rope',
      'Licensed for print, web and signage',
      'Delivered as OTF and WOFF2',
    ],
    outcomes: [
      'Volunteers recognise the posters from across a beach car park',
      'One font file replaced four mismatched ones',
      'Used on 1,200 printed bin labels',
    ],
  },
  {
    id: 'lantern',
    cat: ['motion'],
    size: '',
    title: 'Lantern Hour',
    tag: 'Motion',
    year: 2024,
    role: 'Title sequence and social loops',
    blurb: 'Title sequence and social loops for a podcast about night shifts.',
    specs: [
      '22-second title sequence in 4K and vertical cuts',
      'Eight looping social clips, each under 6 MB',
      'Colour scripted to the time of night in each episode',
    ],
    outcomes: [
      'Completion rate on short clips doubled',
      'The edit team reuses the template without us',
    ],
  },
  {
    id: 'harbourline',
    cat: ['web'],
    size: '',
    title: 'Harbourline rail guide',
    tag: 'Web',
    year: 2024,
    role: 'Research, design and front-end build',
    blurb: 'A timetable site rebuilt around one rule: find your train in under five seconds.',
    specs: [
      'Search-first timetable with no login',
      'Works offline after the first visit',
      'Every template checked against WCAG 2.2 AA',
    ],
    outcomes: [
      'Median time to find a departure fell from 19 to 4 seconds in testing',
      'Support emails about timetables dropped by a third',
    ],
  },
  {
    id: 'fieldwork',
    cat: ['web', 'motion'],
    size: 'w2',
    title: 'Fieldwork seed shop',
    tag: 'Web + motion',
    year: 2026,
    role: 'Design, build and product-page animation',
    blurb: 'A seed catalogue where each product page grows as you scroll.',
    specs: [
      'Forty hand-drawn plant illustrations',
      'Scroll-linked growth animation using only transform and opacity',
      'Static fallback for reduced-motion visitors',
    ],
    outcomes: [
      'Average session length rose by 52%',
      'Pages stay under 300 KB, illustrations included',
    ],
  },
  {
    id: 'kilnrow',
    cat: ['identity', 'motion'],
    size: 'w2',
    title: 'Kiln Row market',
    tag: 'Identity + motion',
    year: 2026,
    role: 'Identity, signage and animated banners',
    blurb: 'Signage and a flexible identity for a weekend makers’ market in a converted pottery.',
    specs: [
      'A stamp system with 24 interchangeable marks',
      'Wayfinding signs readable from 20 metres',
      'Animated banners for the market’s screens',
    ],
    outcomes: [
      'Stallholders print their own stamps from the kit',
      'First-season footfall was up 30% on the old market',
    ],
  },
];

export const PHASES = [
  {
    title: 'Listen',
    when: 'Week 1',
    text: 'A two-hour call and a homework sheet. We ask for the exact words your customers use, the things you are embarrassed about, and the three competitors you quietly admire.',
    out: ['Call notes and a one-page brief', 'Customer language list', 'Agreed scope and schedule'],
  },
  {
    title: 'Sketch',
    when: 'Weeks 2 to 3',
    text: 'Paper first. You get three rough directions, drawn quickly and honestly, and a note on which one we would pick and why.',
    out: ['Three sketched directions', 'Our recommendation', 'One round of feedback'],
  },
  {
    title: 'Build',
    when: 'Weeks 4 to 8',
    text: 'Design and code move together, so what you approve is what ships. You see a working link every week, not a slide deck at the end.',
    out: ['Weekly working links', 'Responsive, accessible build', 'Content and motion pass'],
  },
  {
    title: 'Hand over',
    when: 'Week 9 on',
    text: 'A short guide, every source file, and a call six weeks later to fix whatever real use shows up.',
    out: ['Source files and fonts', 'A guide that fits on two pages', 'Six-week check-in'],
  },
];

export const MATRIX = {
  cols: ['Sprint', 'Studio', 'Retainer'],
  rec: 1,
  rows: [
    ['Best for', 'One focused problem, like a landing page or a logo refresh', 'A full identity and website', 'Ongoing design and motion for a growing team'],
    ['Timeline', '2 weeks', '8 to 12 weeks', 'Month to month'],
    ['Who works on it', 'One designer and one developer', 'All three of us, plus you', 'The same two people every month'],
    ['Revisions', '2 rounds', '3 rounds per phase', 'Unlimited requests, one at a time'],
    ['Handover', 'Source files', 'Source files, a guide and a six-week check-in', 'Shared workspace and a monthly review'],
    ['Starting from', '$6,000', '$24,000', '$4,000 per month'],
  ],
};

export const STORIES = [
  {
    type: 'quote',
    cls: 'big',
    text: 'They asked what we were embarrassed about before they asked what we wanted. That one question rewrote our whole brief.',
    who: 'Founder, Marrow & Co.',
  },
  {
    type: 'case',
    tag: 'Case snapshot · Harbourline',
    title: 'Find your train, fast',
    before: '19 s',
    after: '4 s',
    text: 'Median time to find a departure in moderated testing, before and after the rebuild.',
  },
  {
    type: 'quote',
    cls: 'sm',
    text: 'The handover guide is the only brand document our team has opened twice.',
    who: 'Operations lead, Tidewrack charity',
  },
];

export const NOTES = [
  {
    d: '2026-11-18',
    t: 'Studio',
    h: 'Booking for February',
    p: 'Two Studio slots and one Sprint are open for February. Send a short note about what you are making and we will reply within two working days.',
  },
  {
    d: '2026-10-02',
    t: 'Type',
    h: 'Tidewrack 1.2 adds an italic',
    p: 'The italic is drawn from the way rope leans when it dries. It ships with the same 380 glyphs and is free for the charity’s volunteers.',
  },
  {
    d: '2026-09-10',
    t: 'Web',
    h: 'Why we still write HTML by hand',
    p: 'Hand-written pages are smaller, easier to make accessible and easier to hand over. We reach for a CMS only when the client’s team will edit daily.',
  },
  {
    d: '2026-07-21',
    t: 'Process',
    h: 'Homework sheet, version 3',
    p: 'The sheet is shorter and the questions are better. The one that works hardest: what would a customer say about you that you would rather they did not?',
  },
  {
    d: '2026-05-30',
    t: 'Studio',
    h: 'Retainers are open',
    p: 'For teams that need steady design and motion without hiring: the same two people every month, one request at a time.',
  },
];

export const FAQ = [
  {
    cat: 'Process',
    q: 'How long does a project take?',
    a: 'A Sprint takes two weeks. A Studio project usually takes eight to twelve, depending on how quickly feedback comes back.',
  },
  {
    cat: 'Process',
    q: 'What do you need from me before we start?',
    a: 'A short brief, five things customers have said about you in their own words, and access to anything we will be replacing. The homework sheet walks you through it.',
  },
  {
    cat: 'Process',
    q: 'Do you work with clients in other time zones?',
    a: 'Yes. We work remotely and plan calls around your day. Written updates and weekly working links mean you rarely need to be online at the same time as us.',
  },
  {
    cat: 'Pricing',
    q: 'How much does a project cost?',
    a: 'Sprints start from $6,000 and Studio projects from $24,000. Retainers start at $4,000 a month. These are sample figures, and the final quote depends on scope.',
  },
  {
    cat: 'Pricing',
    q: 'Can payments be split?',
    a: 'Studio projects are billed in three parts: at the start, at the end of Sketch, and at handover.',
  },
  {
    cat: 'Technical',
    q: 'Do you use templates or page builders?',
    a: 'No. Sites are written by hand in HTML, CSS and JavaScript. We can hand over to a CMS if you need one.',
  },
  {
    cat: 'Technical',
    q: 'Will my site be accessible?',
    a: 'We build and test against WCAG 2.2 AA: keyboard use, colour contrast, focus states and reduced motion.',
  },
  {
    cat: 'Technical',
    q: 'Who owns the files at the end?',
    a: 'You do, in full, once the final payment is made. That includes source files, fonts we draw for you, and the code.',
  },
  {
    cat: 'Assistant',
    q: 'Can the assistant answer questions that are not about Oddbird?',
    a: 'Yes. Odd is built to answer general questions too, such as code, writing or facts. In this demo it replies with sample answers until a live model is connected.',
  },
  {
    cat: 'Assistant',
    q: 'Is my chat saved anywhere?',
    a: 'Only in your own browser, on your device. New Chat clears it.',
  },
];

export const LEGAL = {
  privacy: [
    'Privacy',
    'Sample text. This demo keeps your theme, ink and chat history in your own browser only, and sends nothing to a server. When the assistant is connected to a model, the messages you type will be sent to the provider that site owner configures.',
  ],
  terms: [
    'Terms',
    'Sample text. Project work is governed by a written agreement signed before work starts. Prices and timelines on this page are examples and are not offers.',
  ],
  a11y: [
    'Accessibility',
    'We aim to meet WCAG 2.2 AA. You can switch themes and reduce motion from the header and footer. If something is hard to use, email hello@oddbird.example and we will fix it.',
  ],
};

export const SECTION_ASKS = {
  top: [
    'Explain how a hash map works',
    'Write a polite follow-up email',
    'Brainstorm names for a coffee cart',
    'What should I check before launching a website?',
  ],
  work: [
    'How does a project run, phase by phase?',
    'What does a Sprint cost compared with a Studio project?',
    'What should I check before launching a website?',
  ],
  how: [
    'How long does each phase take?',
    'What should I prepare before the first call?',
    'Brainstorm names for a coffee cart',
  ],
  compare: [
    'Sprint, Studio or Retainer: which should I pick?',
    'What does a Retainer include?',
    'How much does a Studio project cost?',
  ],
  notes: [
    'How long does a project take?',
    'Who owns the files at the end?',
    'Write a polite follow-up email',
  ],
  faq: [
    'Who owns the files at the end?',
    'Do you use templates?',
    'Is my chat saved anywhere?',
  ],
  talk: [
    'Write a polite follow-up email',
    'How long does a project take?',
    'Sprint, Studio or Retainer: which should I pick?',
  ],
};
