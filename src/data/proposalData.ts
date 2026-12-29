export type GrowthCategory =
  | 'All'
  | 'Demand & Awareness'
  | 'Content & Creative'
  | 'Trust & Discovery'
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
  websiteUrl: string;
  industry: string;
  niche: string;
  city: string;
  country: string;
  locations: {
    label: string;
    address: string;
    verification: 'Verified Public Listing' | 'Cross-Referenced Web Portal';
  }[];
  whatsappDisplay: string;
  whatsappHref: string;
  primaryOfferings: string[];
  proposalSubdomain: string;
}

export interface CompetitorEntry {
  name: string;
  karachiPresence: string;
  positioning: string;
  competitiveAdvantage: string;
  marketOpportunity: string;
  rexCounterStrategy: string;
  matrix: {
    atelierHeritage: string;
    editorialVideo: string;
    localSearchVisibility: string;
    privateConsultationFlow: string;
  };
}

export interface GrowthStation {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  classification: Exclude<GrowthCategory, 'All'>;
  coordinates: { x: number; y: number };
  explodedOffset: { x: number; y: number };
  businessProblemSolved: string;
  executionStrategy: string;
  monthlyActivities: string[];
  expectedCommercialContribution: string;
  measurementIndicators: string[];
}

export interface ContentPillar {
  index: string;
  title: string;
  format: string;
  narrativePurpose: string;
  exampleAngles: string[];
}

export interface CommercialAddOn {
  id: string;
  title: string;
  category: string;
  summary: string;
  deliverableUnit: string;
  recommendedPhase: string;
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
  name: 'AHS - House of Bespoke',
  shortName: 'AHS Bespoke',
  instagramHandle: '@ahsbespoke',
  instagramUrl: 'https://www.instagram.com/ahsbespoke/',
  websiteUrl: 'https://www.ahspremiumwear.com',
  industry: 'Luxury Fashion & Artisanal Tailoring',
  niche: 'Bespoke Menswear, Ceremonial Couture & Curated Lifestyle Wear',
  city: 'Karachi',
  country: 'Pakistan',
  locations: [
    {
      label: 'Phase 8 Bespoke Atelier',
      address: 'Shop 2, 61-C, Main Zulfiqar Avenue, Phase 8, DHA, Karachi',
      verification: 'Verified Public Listing',
    },
    {
      label: 'Zamzama Flagship Presence',
      address: '24 Zamzama Boulevard, Phase 5, DHA, Karachi',
      verification: 'Cross-Referenced Web Portal',
    },
  ],
  whatsappDisplay: '+92 307 2755777',
  whatsappHref: 'https://wa.me/923072755777',
  primaryOfferings: [
    'Bespoke Two-Piece & Three-Piece Suits',
    'Hand-Tailored Sherwanis & Prince Coats',
    'Custom Waistcoats & Shalwar Qameez',
    'Curated House Fragrances, Fine Jewellery & Timepieces',
  ],
  proposalSubdomain: 'ahsbespoke.rexmedia.ae',
};

export const CHAPTER_ONE_DATA = {
  headline: 'Every Stitch Is Bespoke. Does Your Digital Presence Carry the Same Authority?',
  subheadline:
    'AHS - House of Bespoke occupies prime physical real estate in DHA Karachi and crafts garments with genuine sartorial discipline. This proposal outlines how to turn that atelier standard into predictable private-fitting demand, wedding commission volume, and lasting brand equity.',
  consequencesOfInaction: [
    {
      index: '01',
      title: 'Discovery Loss to Loud Neighbours',
      detail:
        'High-intent grooms and corporate executives searching DHA Phase 5 and Phase 8 gravitate toward houses whose digital storytelling dominates search and Reels.',
    },
    {
      index: '02',
      title: 'Unqualified Price Enquiries',
      detail:
        'When bespoke canvas construction, cloth provenance, and hand-finishing are unseen online, prospects judge the house on garment price alone rather than tailoring mastery.',
    },
    {
      index: '03',
      title: 'Fragmented Brand Architecture',
      detail:
        'Running separate digital narratives across House of Bespoke (@ahsbespoke) and lifestyle categories dilutes the singular prestige of a true Karachi couture house.',
    },
    {
      index: '04',
      title: 'Seasonal Wedding Pipeline Volatility',
      detail:
        'Without always-on groom lookbooks, structured WhatsApp appointment funnels, and local search authority, consultations spike erratically instead of compounding year-round.',
    },
  ],
  immediateGains: [
    {
      index: '01',
      title: 'Editorial Authority Matching the Cut',
      detail:
        'Macro cloth-and-stitch cinematography that lets discerning Karachi and diaspora clients feel the lapel roll and fabric weight before stepping into Zulfiqar Avenue.',
    },
    {
      index: '02',
      title: 'Frictionless Private Fitting Bookings',
      detail:
        'Dedicated appointment architecture connecting Instagram, Google Maps, and WhatsApp (+92 307 2755777) into pre-qualified fitting slots.',
    },
    {
      index: '03',
      title: 'DHA & Overseas Client Capture',
      detail:
        'Geo-targeted acquisition calibrated for DHA Phase 5–8, Clifton executives, and overseas Pakistani wedding parties commissioning outfits remotely.',
    },
    {
      index: '04',
      title: 'Cross-Category Lifetime Value',
      detail:
        'Structured clienteling that turns a single groom sherwani or executive suit commission into repeat suiting, Eid couture, and signature Noir Oud fragrance retention.',
    },
  ],
};

export const BRAND_AUDIT_DATA = {
  assetsBuilt: [
    {
      title: 'Prime DHA Phase 8 & Zamzama Footprint',
      status: 'Verified Public Presence',
      detail:
        'Positioned on Main Zulfiqar Avenue (Phase 8) alongside Zamzama Boulevard (Phase 5), placing AHS directly inside Karachi’s highest-spending menswear corridors.',
    },
    {
      title: 'Distinctive Sartorial Monogram Identity',
      status: 'Verified Visual Asset',
      detail:
        'The sliced serif AHS monogram paired with "House of Bespoke" carries genuine Savile-meets-contemporary editorial restraint—far cleaner than ornate wedding-only logos.',
    },
    {
      title: 'Full-Wardrobe & Lifestyle Range',
      status: 'Verified Product Portfolio',
      detail:
        'Spans structured western suiting, sherwanis, waistcoats, shalwar qameez, and lifestyle extensions (house fragrances, watches, fine jewellery), raising potential order value.',
    },
    {
      title: 'Direct Concierge WhatsApp Line',
      status: 'Verified Enquiry Channel',
      detail:
        'Active WhatsApp concierge (+92 307 2755777) provides the exact high-touch communication channel luxury bespoke buyers prefer over generic web forms.',
    },
  ],
  strategicOpportunities: [
    {
      title: 'Unified Digital Identity Across @ahsbespoke & Web',
      status: 'Observed Positioning Gap',
      detail:
        'Aligning @ahsbespoke Instagram storytelling with ahspremiumwear.com creates one cohesive luxury house rather than separate retail and atelier impressions.',
    },
    {
      title: 'Craft-Driven Short-Form Video Production',
      status: 'Requires Live Account Audit',
      detail:
        'Bespoke buyers need proof of construction—chalk drafting, basting stitches, canvas structure, and drape tests—to justify bespoke pricing over off-the-rack designers.',
    },
    {
      title: 'Local Search & Google Business Profile Authority',
      status: 'Observed Discovery Opportunity',
      detail:
        'Optimising Google Maps listings for Phase 8 and Zamzama captures high-intent "bespoke tailor DHA Karachi" and "custom sherwani Clifton" searches.',
    },
    {
      title: 'Structured Appointment & Overseas Measurement Funnel',
      status: 'Requires Conversion Audit',
      detail:
        'Replacing casual DM back-and-forth with a guided garment-type and date intake speeds up consultation booking for both Karachi locals and UK/UAE/US wedding clients.',
    },
  ],
};

export const COMPETITORS: CompetitorEntry[] = [
  {
    name: 'Republic by Omar Farooq',
    karachiPresence: 'Bukhari Commercial Lane 5, DHA Phase 6, Karachi',
    positioning:
      'Benchmark contemporary luxury menswear and sharp bespoke evening wear with strong celebrity and editorial visibility.',
    competitiveAdvantage:
      'Cohesive red-carpet editorial photography and instant brand recall among high-budget Karachi and Lahore grooms.',
    marketOpportunity:
      'High-production lookbooks can feel distant or showroom-heavy rather than offering intimate master-cutter transparency.',
    rexCounterStrategy:
      'Position AHS as the connoisseur’s atelier in Phase 8—pairing crisp editorial silhouettes with intimate cloth-book, hand-basting, and 1-on-1 cutter storytelling.',
    matrix: {
      atelierHeritage: 'Strong Editorial',
      editorialVideo: 'High Cadence',
      localSearchVisibility: 'High Brand Search',
      privateConsultationFlow: 'Structured',
    },
  },
  {
    name: 'Ismail Farid',
    karachiPresence: 'Main Zamzama Boulevard (Phase 5) & Dolmen Mall Clifton',
    positioning:
      'Contemporary Pakistani menswear authority merging disciplined tailoring lines with modern eastern-western fusion.',
    competitiveAdvantage:
      'Dual retail accessibility across Zamzama and Dolmen Clifton paired with established press credibility.',
    marketOpportunity:
      'Retail-forward visibility leaves room for a pure bespoke house centred around individual measurement rituals and private Zulfiqar Avenue fittings.',
    rexCounterStrategy:
      'Contrast mass retail availability with AHS’s private-appointment exclusivity, custom fabric curation, and tailored lifestyle pairings.',
    matrix: {
      atelierHeritage: 'Designer Retail',
      editorialVideo: 'Campaign Driven',
      localSearchVisibility: 'Strong Retail Maps',
      privateConsultationFlow: 'Walk-in + Appt',
    },
  },
  {
    name: 'A. Moosajee Sons / Cavalier Bespoke',
    karachiPresence: 'Khayaban-e-Shaheen (DHA Phase 8) & Dolmen Mall Clifton',
    positioning:
      'Multi-generational heritage fabric and bespoke suiting institution carrying deep institutional trust in Karachi.',
    competitiveAdvantage:
      'Generational loyalty, imported suiting cloth reputation, and a direct Phase 8 neighbourhood presence.',
    marketOpportunity:
      'Heritage institutions often skew traditional in digital pacing, creating space for AHS to win younger executives and modern grooms.',
    rexCounterStrategy:
      'Capture the next generation of DHA Phase 8 executives with sharper modern silhouettes, Reels-first styling education, and streamlined digital booking.',
    matrix: {
      atelierHeritage: 'Multi-Generational',
      editorialVideo: 'Traditional',
      localSearchVisibility: 'Established',
      privateConsultationFlow: 'In-Store Legacy',
    },
  },
  {
    name: 'Emraan Rajput',
    karachiPresence: '5th Commercial Lane, Zamzama Boulevard, DHA Phase 5',
    positioning:
      'Festive ceremonial specialist recognised for structured prince coats, embroidered sherwanis, and 3-piece wedding suits.',
    competitiveAdvantage:
      'Strong association with bridal/groom season volume and ornate festive detailing in Zamzama.',
    marketOpportunity:
      'Heavy focus on wedding opulence leaves understated, architectural bespoke minimalism under-served in Karachi.',
    rexCounterStrategy:
      'Own the "quiet luxury" bespoke lane—clean monochrome craftsmanship, understated tonal embroidery, and timeless eveningwear that ages gracefully.',
    matrix: {
      atelierHeritage: 'Festive Couture',
      editorialVideo: 'Lookbook Focused',
      localSearchVisibility: 'Wedding Keywords',
      privateConsultationFlow: 'Showroom Led',
    },
  },
  {
    name: 'Humayun Alamgir',
    karachiPresence: '4th Zamzama Lane, Phase 5 Commercial Area, DHA',
    positioning:
      'High-profile designer menswear label focused on custom sherwanis, waistcoats, and statement occasion kurta sets.',
    competitiveAdvantage:
      'High social recognition and strong celebrity-adjacent groom appeal.',
    marketOpportunity:
      'Opportunity for AHS to lead on year-round executive suiting and full-wardrobe bespoke continuity beyond single wedding events.',
    rexCounterStrategy:
      'Build a dual-engine calendar: year-round executive suiting & wardrobe architecture alongside peak ceremonial wedding campaigns.',
    matrix: {
      atelierHeritage: 'Celebrity Designer',
      editorialVideo: 'High Volume',
      localSearchVisibility: 'Strong Designer SEO',
      privateConsultationFlow: 'Boutique Led',
    },
  },
];

export const COMPETITIVE_ADVANTAGES = [
  {
    index: '01',
    title: 'Phase 8 Quiet-Luxury Positioning',
    detail:
      'Own the understated, architectural Savile-meets-Karachi aesthetic that mirrors AHS’s monochrome monogram and appeals to modern founders, executives, and discerning grooms.',
  },
  {
    index: '02',
    title: 'Process-First Craft Transparency',
    detail:
      'Turn cloth selection, chalk pattern drafting, and basted first fittings into visual proof—making bespoke value undeniable before a price conversation begins.',
  },
  {
    index: '03',
    title: 'Unified Suiting + Lifestyle Ecosystem',
    detail:
      'Cross-pollinate bespoke tailoring clients into curated house fragrances, timepieces, and celebratory ensembles through structured post-fitting clienteling.',
  },
];

export const GROWTH_STATIONS: GrowthStation[] = [
  {
    id: 'brand-strategy',
    index: '01',
    name: 'Bespoke Brand Architecture',
    shortLabel: 'Brand Architecture',
    classification: 'Content & Creative',
    coordinates: { x: 21, y: 20 },
    explodedOffset: { x: -4, y: -4 },
    businessProblemSolved:
      'Resolves brand fragmentation between House of Bespoke (@ahsbespoke) and broader retail listings so high-value buyers recognise one unmistakable luxury house.',
    executionStrategy:
      'Codify typography, monochrome-and-brass art direction, tone of voice, and garment taxonomy across Instagram, web, packaging, and private showroom collateral.',
    monthlyActivities: [
      'Monthly brand art-direction review across all campaigns',
      'Unified copywriting & styling taxonomy for suiting vs. ceremonial lines',
      'Consistent monogram, watermark, and lookbook grid governance',
    ],
    expectedCommercialContribution:
      'Elevates perceived tailoring value, reducing price sensitivity during private fabric consultations.',
    measurementIndicators: [
      'Visual & messaging consistency across IG & web',
      'High-tier fabric & custom commission mix share',
      'Qualitative enquiry calibre from target DHA/Clifton postcodes',
    ],
  },
  {
    id: 'atelier-production',
    index: '02',
    name: 'Atelier Film & Editorial Production',
    shortLabel: 'Atelier Cinema',
    classification: 'Content & Creative',
    coordinates: { x: 50, y: 13 },
    explodedOffset: { x: 0, y: -4 },
    businessProblemSolved:
      'Replaces static mannequin photos with tactile cinema that proves hand-finishing, drape, and fabric provenance.',
    executionStrategy:
      'On-location monthly shoots inside DHA Phase 8 & Zamzama capturing master cutters, chalk drafting, lapel rolling, and finished silhouette lookbooks.',
    monthlyActivities: [
      'Monthly atelier cinema & editorial photography shoot',
      '4–6 macro craft Reels (cloth drape, basting, buttonholes)',
      'Seasonal lookbook stills for suiting, sherwanis & lifestyle pieces',
    ],
    expectedCommercialContribution:
      'Builds immediate trust with first-time bespoke clients and overseas families vetting quality remotely.',
    measurementIndicators: [
      'Reel 3-second hold rate & completion rate',
      'Editorial saves & shares per garment post',
      'Direct DM replies triggered by lookbook reels',
    ],
  },
  {
    id: 'social-stewardship',
    index: '03',
    name: 'Instagram & Social Stewardship',
    shortLabel: 'Social Stewardship',
    classification: 'Content & Creative',
    coordinates: { x: 79, y: 20 },
    explodedOffset: { x: 4, y: -4 },
    businessProblemSolved:
      'Eliminates sporadic publishing gaps and unoptimised profile architecture on @ahsbespoke.',
    executionStrategy:
      'Operate a disciplined 3–4x weekly editorial calendar across Reels, carousels, and curated Story highlights covering Fabrics, Fittings, Grooms, and Atelier.',
    monthlyActivities: [
      'Structured monthly content calendar & caption storytelling',
      'Profile bio, Story highlight covers & link-in-bio funnel upkeep',
      'Active comment & Story reply concierge routing to WhatsApp',
    ],
    expectedCommercialContribution:
      'Keeps AHS top-of-mind throughout the 6–12 week decision cycle before a client books a fitting.',
    measurementIndicators: [
      'Publishing cadence consistency',
      'Profile visits to link/WhatsApp click-through ratio',
      'Non-follower organic reach across Karachi menswear audiences',
    ],
  },
  {
    id: 'performance-acquisition',
    index: '04',
    name: 'Precision Paid Acquisition',
    shortLabel: 'Paid Acquisition',
    classification: 'Demand & Awareness',
    coordinates: { x: 16, y: 50 },
    explodedOffset: { x: -4, y: 0 },
    businessProblemSolved:
      'Prevents reliance on slow organic reach or passive walk-ins during off-peak suiting months.',
    executionStrategy:
      'Deploy tightly geo-fenced Meta campaigns targeting DHA, Clifton, corporate districts, and overseas Pakistani wedding diaspora (UK, UAE, North America) routed to WhatsApp & booking intake.',
    monthlyActivities: [
      'Segmented campaign architecture (Executive Suiting vs. Groom Couture)',
      'Geo-fenced creative testing around DHA Phase 5–8 & Clifton',
      'Diaspora wedding-season retargeting funnels',
    ],
    expectedCommercialContribution:
      'Generates steady, measurable weekly private fitting enquiries aligned with atelier capacity.',
    measurementIndicators: [
      'Cost per qualified fitting enquiry',
      'WhatsApp consultation conversation start rate',
      'Booked appointment show-up rate',
    ],
  },
  {
    id: 'local-discovery',
    index: '05',
    name: 'Local SEO, Maps & AI Search (GEO)',
    shortLabel: 'Local SEO & GEO',
    classification: 'Trust & Discovery',
    coordinates: { x: 84, y: 50 },
    explodedOffset: { x: 4, y: 0 },
    businessProblemSolved:
      'Captures buyers actively searching Google Maps and AI assistants for bespoke tailors and groomwear in DHA Karachi.',
    executionStrategy:
      'Optimise Google Business Profiles for Zulfiqar Avenue & Zamzama, build structured bespoke service pages, and implement Schema.org & review generation workflows.',
    monthlyActivities: [
      'Google Business Profile photo updates, Q&A & category tuning',
      'Karachi bespoke & groomwear search intent content mapping',
      'Post-fitting Google review invitation workflow',
    ],
    expectedCommercialContribution:
      'Converts high-intent local and visiting overseas searches directly into Maps direction clicks and calls.',
    measurementIndicators: [
      'Google Business Profile direction requests & calls',
      'Verified client review count & rating velocity',
      'Non-branded local search impression growth',
    ],
  },
  {
    id: 'conversion-funnel',
    index: '06',
    name: 'Digital Concierge & Fitting Funnel',
    shortLabel: 'Fitting Funnel',
    classification: 'Conversion & Retention',
    coordinates: { x: 21, y: 80 },
    explodedOffset: { x: -4, y: 3 },
    businessProblemSolved:
      'Stops qualified Instagram and web visitors from dropping off due to slow or unstructured manual DM exchanges.',
    executionStrategy:
      'Engineer a fast mobile booking & consultation intake (garment type, occasion date, branch preference, fabric tier) feeding straight into AHS’s WhatsApp concierge (+92 307 2755777).',
    monthlyActivities: [
      'Conversion-focused private appointment landing page optimisation',
      'Pre-qualified WhatsApp intake script & response templates',
      'Remote measurement guide for overseas bespoke commissions',
    ],
    expectedCommercialContribution:
      'Shortens time from initial digital discovery to confirmed in-atelier measurement session.',
    measurementIndicators: [
      'Landing page to WhatsApp/booking conversion rate',
      'First-response time to fitting enquiries',
      'Completed fittings per month',
    ],
  },
  {
    id: 'pr-community',
    index: '07',
    name: 'Discreet Creator & Groom Advocacy',
    shortLabel: 'Groom Advocacy',
    classification: 'Demand & Awareness',
    coordinates: { x: 50, y: 86 },
    explodedOffset: { x: 0, y: 3 },
    businessProblemSolved:
      'Avoids over-exposed mass influencer gifting that cheapens a bespoke house’s exclusivity.',
    executionStrategy:
      'Curate selective collaborations with Karachi architects, founders, and tasteful grooms—producing authentic "day in the fitting" and wedding-day documentary stories.',
    monthlyActivities: [
      'Vetting 2–3 high-alignment tastemakers or real groom stories per quarter',
      'Co-authored editorial wedding-day & wardrobe reels',
      'Private trunk-show / fabric-preview invitation assets',
    ],
    expectedCommercialContribution:
      'Builds high-trust peer validation inside Karachi’s tight-knit business and family networks.',
    measurementIndicators: [
      'Referral-attributed consultation bookings',
      'Tagged groom & editorial UGC quality',
      'Private preview RSVP conversion',
    ],
  },
  {
    id: 'clienteling-analytics',
    index: '08',
    name: 'Clienteling, Retention & Commercial Reporting',
    shortLabel: 'Clienteling & ROI',
    classification: 'Conversion & Retention',
    coordinates: { x: 79, y: 80 },
    explodedOffset: { x: 4, y: 3 },
    businessProblemSolved:
      'Turns one-time wedding or suit buyers into multi-year wardrobe patrons while giving AHS leadership full commercial clarity.',
    executionStrategy:
      'Implement measurement-archive follow-ups (Eid collections, seasonal winter wool drops, Noir Oud fragrance gifting) alongside monthly commercial attribution reporting.',
    monthlyActivities: [
      'Automated/concierge seasonal wardrobe & Eid check-in calendar',
      'VIP client lookbook previews for repeat bespoke measurements',
      'Monthly Rex Media executive report linking spend to booked fittings',
    ],
    expectedCommercialContribution:
      'Compounds repeat revenue from existing measurement profiles where pattern-drafting cost is already amortised.',
    measurementIndicators: [
      'Repeat client commission rate (6–12 month window)',
      'Cross-category attach rate (fragrance, waistcoat, accessories)',
      'Blended acquisition cost per confirmed bespoke order',
    ],
  },
];

export const CONTENT_PILLARS: ContentPillar[] = [
  {
    index: '01',
    title: 'Fabric Provenance & Cloth Books',
    format: 'Macro Reels · Carousel Guides',
    narrativePurpose: 'Educate buyers on Super 130s–150s wool weight, breathability for Karachi weather, and raw silk weave.',
    exampleAngles: ['Why half-canvas drapes differently in humid Karachi evenings', 'Inside our winter wool & ceremonial silk swatch library'],
  },
  {
    index: '02',
    title: 'The Master Cutter’s Chalk & Shears',
    format: 'ASMR Craft Reels · Behind-the-Scenes',
    narrativePurpose: 'Prove genuine bespoke construction from paper pattern drafting to basted first fitting.',
    exampleAngles: ['22 measurements before a single cut is made', 'Hand-padded lapels vs. fused off-the-rack jackets'],
  },
  {
    index: '03',
    title: 'Groom & Ceremonial Architecture',
    format: 'Editorial Portraits · Lookbook Films',
    narrativePurpose: 'Showcase understated sherwanis, structured prince coats, and coordinated barat/valima ensembles.',
    exampleAngles: ['Three silhouettes for a three-day Karachi wedding', 'Tonal embroidery engineered for evening flash photography'],
  },
  {
    index: '04',
    title: 'The Executive Wardrobe System',
    format: 'Styling Breakdowns · Founder Stories',
    narrativePurpose: 'Drive year-round weekday suiting demand outside peak wedding months.',
    exampleAngles: ['Building a 4-jacket travel wardrobe for Karachi–Dubai founders', 'The unstructured blazer for boardroom to dinner'],
  },
  {
    index: '05',
    title: 'Private Salon & Zulfiqar Avenue Ritual',
    format: 'Atmospheric Reels · Client Concierge',
    narrativePurpose: 'Demystify the private fitting experience so first-time bespoke buyers book with confidence.',
    exampleAngles: ['What happens during your 45-minute Phase 8 consultation', 'Remote fitting workflow for London & Dubai grooms'],
  },
  {
    index: '06',
    title: 'Lifestyle & Finishing Details',
    format: 'Still Life Photography · Pairing Guides',
    narrativePurpose: 'Integrate house fragrances (Noir Oud), cuffs, waistcoats, and timepieces into complete gifting and attire baskets.',
    exampleAngles: ['Completing the black-tie silhouette with Noir Oud', 'Monogrammed linings and horn button selection'],
  },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Month 01',
    title: 'Foundation, Brand Unification & Atelier Production',
    summary: 'Audit live @ahsbespoke & web analytics, unify brand tokens, shoot inaugural craft & lookbook library in DHA Phase 8, and optimise Google Business Profiles & WhatsApp intake.',
    deliverables: [
      'Complete analytics & conversion baseline audit',
      'Unified AHS House of Bespoke visual & copy system',
      'Inaugural Phase 8 atelier film & photography production',
      'Google Business Profile & WhatsApp concierge funnel setup',
    ],
  },
  {
    phase: 'Month 02',
    title: 'Editorial Cadence & Precision Acquisition Launch',
    summary: 'Activate 3–4x weekly craft-and-lookbook publishing, launch geo-fenced DHA/Clifton suiting & groomwear Meta campaigns, and initiate post-fitting Google review flows.',
    deliverables: [
      'Consistent Reels & editorial carousel cadence on @ahsbespoke',
      'Segmented paid campaigns (Suiting + Ceremonial Couture)',
      'Overseas diaspora remote-fitting landing flow live',
      'First commercial attribution & cost-per-fitting review',
    ],
  },
  {
    phase: 'Month 03',
    title: 'Seasonal Scale, Tastemaker Proof & Clienteling',
    summary: 'Scale winning ad creatives, publish curated groom & founder fitting stories, launch VIP repeat-measurement wardrobe previews, and refine 90-day ROI targets.',
    deliverables: [
      'Real groom / founder documentary editorial features',
      'Repeat client seasonal fabric & fragrance outreach',
      'Local SEO & AI Search structured content expansion',
      'Quarter-end commercial review & next-quarter scaling plan',
    ],
  },
];

export const COMMERCIAL_ADDONS: CommercialAddOn[] = [
  {
    id: 'lookbook-film',
    title: 'Seasonal Editorial Campaign Film',
    category: 'Creative Production',
    summary: 'Dedicated half-day architectural location shoot for wedding season or Eid collection launch with hero 45-second film and cutdowns.',
    deliverableUnit: 'Per Seasonal Capsule',
    recommendedPhase: 'Pre-Wedding / Eid Peak',
  },
  {
    id: 'ecommerce-atelier',
    title: 'Web Lookbook & Fitting Concierge Portal',
    category: 'Digital Infrastructure',
    summary: 'Conversion-focused upgrade linking ahspremiumwear.com directly to an interactive fabric/occasion booking intake and overseas measurement guide.',
    deliverableUnit: 'One-Time Architecture Sprint',
    recommendedPhase: 'Month 01–02',
  },
  {
    id: 'diaspora-funnel',
    title: 'Overseas Diaspora Wedding Funnel',
    category: 'Performance Marketing',
    summary: 'Dedicated UK, UAE, and North America campaign layer capturing overseas grooms commissioning AHS outfits ahead of Karachi wedding dates.',
    deliverableUnit: 'Quarterly Campaign Layer',
    recommendedPhase: 'Month 02 Onward',
  },
  {
    id: 'vip-packaging-print',
    title: 'Physical Lookbook & Garment Care Collateral',
    category: 'Brand Experience',
    summary: 'Print-ready cloth cards, care dossiers, and private appointment invitations bearing the unified AHS monochrome-and-brass aesthetic.',
    deliverableUnit: 'Print-Ready Suite',
    recommendedPhase: 'Month 01',
  },
];
