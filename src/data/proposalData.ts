export type GrowthCategory =
  | 'All'
  | 'Content & Creative'
  | 'Demand & Discovery'
  | 'Conversion & Retention';

export interface AgencyProfile {
  name: string;
  website: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  instagramHandle: string;
  instagramUrl: string;
}

export interface ClientProfile {
  name: string;
  shortName: string;
  instagramHandle: string;
  instagramUrl: string;
  industry: string;
  city: string;
  country: string;
  locationLabel: string;
  address: string;
  whatsappDisplay: string;
  whatsappHref: string;
  primaryOfferings: string[];
  proposalSubdomain: string;
}

export interface CompetitorEntry {
  name: string;
  area: string;
  positioning: string;
  videoCadence: string;
  localSearch: string;
  bookingFlow: string;
  ahsOpening: string;
}

export interface GrowthStation {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  classification: Exclude<GrowthCategory, 'All'>;
  coordinates: { x: number; y: number };
  explodedOffset: { x: number; y: number };
  focus: string;
  execution: string;
  outcome: string;
}

export const AGENCY_CONFIG: AgencyProfile = {
  name: 'Rex Media',
  website: 'https://www.rexmedia.ae',
  email: 'contact@rexmedia.ae',
  phoneDisplay: '+92 310 2908090',
  phoneHref: 'tel:+923102908090',
  whatsappHref: 'https://wa.me/923102908090',
  instagramHandle: '@rexmedia.ae',
  instagramUrl: 'https://www.instagram.com/rexmedia.ae/',
};

export const CLIENT_PROFILE: ClientProfile = {
  name: 'AHS House of Bespoke',
  shortName: 'AHS Bespoke',
  instagramHandle: '@ahsbespoke',
  instagramUrl: 'https://www.instagram.com/ahsbespoke/',
  industry: 'Bespoke Menswear & Ceremonial Tailoring',
  city: 'Karachi',
  country: 'Pakistan',
  locationLabel: 'Phase 8 Atelier',
  address: 'Shop 2, Plot 61C, Main Zulfiqar Avenue, Phase 8, DHA, Karachi',
  whatsappDisplay: '+92 307 2755777',
  whatsappHref: 'https://wa.me/923072755777',
  primaryOfferings: [
    'Bespoke Two Piece & Three Piece Suits',
    'Hand Tailored Sherwanis & Prince Coats',
    'Custom Waistcoats & Shalwar Qameez',
    'Signature Fragrances & Finishing Details',
  ],
  proposalSubdomain: 'ahsbespoke.rexmedia.ae',
};

export const PACKAGE_DETAILS = {
  name: 'Full Growth Retainer',
  priceDisplay: 'PKR 350,000',
  billingCycle: 'Per Month',
  horizon: '90 Day Initial Engagement',
  adSpendNote:
    'Paid advertising budget is billed directly to your Meta account and kept separate from the monthly retainer.',
  headlineDeliverables: [
    { value: '12', label: 'Reels / Month' },
    { value: '08', label: 'Static & Carousel Posts' },
    { value: '06', label: 'Connected Growth Layers' },
  ],
  inclusions: [
    '12 bespoke Reels filmed, edited, and colour graded monthly',
    '8 Static / Carousel Posts designed with editorial copy monthly',
    'On location shoot direction at the Phase 8 DHA atelier',
    'Full Instagram management, grid curation, and bio optimisation',
    'Meta paid advertising setup, targeting, and weekly optimisation',
    'Google Business Profile setup, Maps optimisation, and review flow',
    'Structured WhatsApp consultation intake and DM routing scripts',
    'Monthly executive report tracking reach, enquiries, and fittings',
  ],
};

export const CHAPTER_ONE_DATA = {
  headline: 'Every Stitch Is Bespoke. Does Your Digital Presence Carry the Same Authority?',
  subheadline:
    'AHS House of Bespoke occupies prime space on Zulfiqar Avenue in DHA Phase 8. This concise plan turns that craft standard into steady private fitting demand across Karachi.',
  risks: [
    {
      index: '01',
      title: 'Lost Local Discovery',
      detail:
        'High intent grooms and executives searching DHA Karachi gravitate toward houses dominating Instagram Reels and Google Maps.',
    },
    {
      index: '02',
      title: 'Price Led Enquiries',
      detail:
        'Without visible cloth provenance and hand finishing online, prospects compare garments on price instead of tailoring standard.',
    },
    {
      index: '03',
      title: 'Seasonal Booking Swings',
      detail:
        'Relying only on wedding season spikes leaves executive suiting demand undercaptured across quieter months.',
    },
  ],
  gains: [
    {
      index: '01',
      title: 'Editorial Authority Online',
      detail:
        'Consistent studio grade Reels and carousels that match the precision of a private Phase 8 fitting.',
    },
    {
      index: '02',
      title: 'Predictable Fitting Bookings',
      detail:
        'A clear path from Instagram, Maps, and paid ads straight into qualified WhatsApp appointments.',
    },
    {
      index: '03',
      title: 'Year Round Client Pipeline',
      detail:
        'Balanced acquisition across groom couture, corporate suiting, Eid capsules, and repeat wardrobe orders.',
    },
  ],
};

export const BRAND_AUDIT_DATA = {
  assetsBuilt: [
    {
      title: 'Prime DHA Phase 8 Address',
      status: 'Verified Presence',
      detail:
        'Located on Main Zulfiqar Avenue, placing the atelier directly inside Karachi’s highest value menswear corridor.',
    },
    {
      title: 'Refined Monogram Identity',
      status: 'Verified Asset',
      detail:
        'The AHS House of Bespoke mark carries clean editorial restraint suited to quiet luxury positioning.',
    },
    {
      title: 'Direct WhatsApp Concierge',
      status: 'Verified Channel',
      detail:
        'Active concierge line (+92 307 2755777) delivers the personal booking touch bespoke clients expect.',
    },
  ],
  gapsToClose: [
    {
      title: 'Consistent Video & Grid Cadence',
      status: 'Primary Opportunity',
      detail:
        'Establishing 12 Reels and 8 Static / Carousel Posts monthly gives discerning buyers regular proof of tailoring quality.',
    },
    {
      title: 'Google Maps & Local Search Visibility',
      status: 'Discovery Opportunity',
      detail:
        'Optimising the Phase 8 Google Business Profile captures high intent local and visiting overseas searches.',
    },
    {
      title: 'Structured Fitting Intake',
      status: 'Conversion Opportunity',
      detail:
        'Guiding enquiries by garment type, occasion date, and timeline speeds up confirmed in atelier appointments.',
    },
  ],
};

export const COMPETITORS: CompetitorEntry[] = [
  {
    name: 'Republic by Omar Farooq',
    area: 'DHA Phase 6',
    positioning: 'Contemporary editorial eveningwear & groomwear',
    videoCadence: 'High',
    localSearch: 'Strong Brand Search',
    bookingFlow: 'Structured',
    ahsOpening: 'Win with intimate Phase 8 cutter access and faster private response.',
  },
  {
    name: 'Ismail Farid',
    area: 'DHA Phase 5 & Clifton',
    positioning: 'Designer eastern & western retail menswear',
    videoCadence: 'Campaign Led',
    localSearch: 'Strong Retail Maps',
    bookingFlow: 'Walk In & Appt',
    ahsOpening: 'Contrast retail racks with pure one on one bespoke measurement rituals.',
  },
  {
    name: 'Emraan Rajput',
    area: 'DHA Phase 5',
    positioning: 'Ornate festive sherwanis & wedding ensembles',
    videoCadence: 'Lookbook Led',
    localSearch: 'Wedding Keywords',
    bookingFlow: 'Showroom Led',
    ahsOpening: 'Own understated monochrome luxury and timeless architectural cuts.',
  },
  {
    name: 'Humayun Alamgir',
    area: 'DHA Phase 5',
    positioning: 'High profile designer groom & occasion wear',
    videoCadence: 'High Volume',
    localSearch: 'Strong Designer SEO',
    bookingFlow: 'Boutique Led',
    ahsOpening: 'Build year round executive suiting equity beyond single wedding events.',
  },
];

export const COMPETITIVE_ADVANTAGES = [
  {
    index: '01',
    title: 'Quiet Luxury Restraint',
    detail:
      'Own the clean, understated lane that matches the AHS monogram instead of competing on loud showroom hype.',
  },
  {
    index: '02',
    title: 'Proof Before Price',
    detail:
      'Let drape, cloth texture, and fit precision anchor perceived value before a consultation begins.',
  },
  {
    index: '03',
    title: 'Direct Concierge Speed',
    detail:
      'Turn every Reel, ad, and Maps click into a smooth, personal WhatsApp booking experience.',
  },
];

export const SCRATCH_INSIGHT_CARD = {
  eyebrow: 'Core Strategic Thesis · Unlocked',
  title: 'Own Quiet Luxury. Let the Craft Close the Room.',
  description:
    'Karachi competitors chase loud wedding hype and broad retail volume. AHS House of Bespoke wins DHA Phase 8 by positioning every piece as private architectural tailoring backed by effortless WhatsApp booking.',
  note: 'Core creative direction guiding every Reel, carousel, and ad campaign.',
};

export const GROWTH_STATIONS: GrowthStation[] = [
  {
    id: 'reels-production',
    index: '01',
    name: '12 Bespoke Reels Production',
    shortLabel: '12 Reels',
    classification: 'Content & Creative',
    coordinates: { x: 24, y: 24 },
    explodedOffset: { x: -4, y: -4 },
    focus: 'Replaces irregular updates with cinema grade vertical storytelling.',
    execution: 'On location filming, editing, sound design, and grading inside the Phase 8 atelier.',
    outcome: 'Stronger non follower reach and immediate trust in tailoring quality.',
  },
  {
    id: 'static-carousel',
    index: '02',
    name: '8 Static / Carousel Posts',
    shortLabel: '8 Posts',
    classification: 'Content & Creative',
    coordinates: { x: 76, y: 24 },
    explodedOffset: { x: 4, y: -4 },
    focus: 'Balances motion content with crisp editorial grid authority.',
    execution: 'Curated typography, garment breakdowns, fabric guides, and styling carousels.',
    outcome: 'Higher saves, shares, and unmistakable visual cohesion on @ahsbespoke.',
  },
  {
    id: 'social-stewardship',
    index: '03',
    name: 'Social Management & Direction',
    shortLabel: 'IG Management',
    classification: 'Content & Creative',
    coordinates: { x: 16, y: 52 },
    explodedOffset: { x: -4, y: 0 },
    focus: 'Eliminates inconsistent posting gaps and diluted brand voice.',
    execution: 'Monthly content calendar, caption writing, highlight covers, and DM routing.',
    outcome: 'Keeps AHS top of mind across the full buying cycle.',
  },
  {
    id: 'paid-acquisition',
    index: '04',
    name: 'Meta Paid Acquisition',
    shortLabel: 'Paid Ads',
    classification: 'Demand & Discovery',
    coordinates: { x: 84, y: 52 },
    explodedOffset: { x: 4, y: 0 },
    focus: 'Removes dependence on slow organic reach during off peak months.',
    execution: 'Geo targeted suiting and groomwear campaigns across DHA, Clifton, and diaspora buyers.',
    outcome: 'Predictable weekly WhatsApp fitting enquiries aligned with capacity.',
  },
  {
    id: 'local-maps',
    index: '05',
    name: 'Google Maps & Local Search',
    shortLabel: 'Maps & SEO',
    classification: 'Demand & Discovery',
    coordinates: { x: 26, y: 78 },
    explodedOffset: { x: -4, y: 3 },
    focus: 'Captures buyers actively searching bespoke tailors in DHA Karachi.',
    execution: 'Google Business Profile optimisation, atelier photography, and post fitting review workflow.',
    outcome: 'More direct direction requests, phone calls, and verified local trust.',
  },
  {
    id: 'whatsapp-conversion',
    index: '06',
    name: 'WhatsApp Funnel & Reporting',
    shortLabel: 'Funnel & ROI',
    classification: 'Conversion & Retention',
    coordinates: { x: 74, y: 78 },
    explodedOffset: { x: 4, y: 3 },
    focus: 'Turns casual DMs and ad clicks into confirmed private appointments.',
    execution: 'Structured intake prompts for +92 307 2755777 paired with monthly executive reporting.',
    outcome: 'Higher booking conversion and full visibility on marketing performance.',
  },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Month 01',
    title: 'Foundation & First Shoot',
    summary:
      'Align brand look, optimise @ahsbespoke and Google Maps, shoot inaugural Phase 8 library, and launch WhatsApp intake.',
    points: [
      'Grid & bio optimisation',
      '12 Reels & 8 Static / Carousel Posts produced',
      'Maps profile & WhatsApp triage live',
    ],
  },
  {
    phase: 'Month 02',
    title: 'Consistent Reach & Paid Launch',
    summary:
      'Maintain publishing rhythm, launch segmented DHA & Clifton Meta campaigns, and activate client review collection.',
    points: [
      'Targeted suiting & groomwear ads live',
      'Full 12 Reels & 8 Static / Carousel Posts cycle',
      'First enquiry cost & fitting review',
    ],
  },
  {
    phase: 'Month 03',
    title: 'Scale & Repeat Clienteling',
    summary:
      'Double down on top performing creatives, re engage past fitting clients for seasonal drops, and finalise quarter two plan.',
    points: [
      'Ad scaling toward lowest cost bookings',
      'Seasonal & Eid client outreach prompts',
      '90 day executive performance review',
    ],
  },
];
