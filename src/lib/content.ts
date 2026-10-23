export type EditorialImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: string;
};

export type ContentSection = { heading: string; paragraphs: string[]; items?: string[] };
export type Program = {
  slug: string;
  number: string;
  title: string;
  eyebrow: string;
  summary: string;
  status: 'Pilot in preparation' | 'Planned';
  illustration: 'tote' | 'flower' | 'ribbon';
  tone: 'pink' | 'sage' | 'butter';
  image?: EditorialImage;
  sections: ContentSection[];
};
export type Story = {
  slug: string;
  title: string;
  category: 'Planning note' | 'Programme explainer' | 'Field update';
  excerpt: string;
  readTime: string;
  image?: EditorialImage;
  publishedAt?: string;
  illustration: 'tote' | 'flower' | 'ribbon';
  tone: 'pink' | 'sage' | 'butter';
  sections: ContentSection[];
};

export const carePacks = [
  { id: 'delivery', number: '01', label: 'A safer arrival', title: 'Delivery essentials', tone: 'peach', description: 'Practical supplies for a cleaner, more prepared beginning.', items: ['Plastic delivery mat', 'Sterile razor blades', 'Surgical gloves', 'Cotton wool', 'Chlorhexidine gel', 'Insecticide-treated mosquito net'] },
  { id: 'comfort', number: '02', label: 'A little warmth', title: 'Comfort & clothing', tone: 'sage', description: 'Soft layers, tiny socks, and something warm to wrap a new life in.', items: ['Sleepsuits', 'Bodysuits, vests, or singlets', 'Baby mittens and socks', 'Caps or beanies', 'Blanket and towels', 'Abada / Ankara cloth'] },
  { id: 'sanitation', number: '03', label: 'Everyday dignity', title: 'Sanitation & care', tone: 'pink', description: 'Everyday care for baby, with mum’s comfort remembered too.', items: ['Reusable cloth nappies / diapers', 'Baby wipes and face cloth', 'Baby soap (medicated soap in the blueprint; suitability to be reviewed)', 'Vaseline / petroleum jelly', 'Maternity sanitary pads'] },
  { id: 'guidance', number: '04', label: 'Knowledge is care', title: 'A helping hand', tone: 'butter', description: 'Simple, visual guidance to help parents feel more prepared.', items: ['Pictorial breastfeeding guide', 'Kangaroo Mother Care (KMC)', 'Safe sleep guidance', 'Cord-care visuals'] },
] as const;

export const programs: Program[] = [
  {
    slug: 'first-steps-care-packs', number: '01', title: 'First steps, thoughtfully packed.', eyebrow: 'The care-pack programme',
    summary: 'Free emergency essentials for mothers and newborns facing immediate hardship. A little bag. A softer beginning.',
    status: 'Pilot in preparation', illustration: 'tote', tone: 'pink',
    sections: [
      { heading: 'Start with what a family needs.', paragraphs: ['A clean nappy. A warm blanket. The practical things that can feel small — until you don’t have them. Our care-pack blueprint brings delivery supplies, clothing, sanitation essentials, and visual guidance together.', 'Pilot contents will depend on available supplies and funding. The full care pack has not yet been costed. Clinical items and educational materials will be reviewed with qualified local health partners.'] },
      { heading: 'One pack. One baby. Freely given.', paragraphs: ['The pilot goal is to reach 100–200 mothers in Nigeria. This is a target, not a count of families already reached.', 'Packs are intended for free distribution, never resale. Parents will not be asked to pay for a pack. Locations, collection dates, and final contents are still being prepared.'] },
      { heading: 'A practical starting point.', paragraphs: ['Our supplier planning quote prices a separate diaper-and-wipes starter set at ₦1,230: 10 Maya small diapers and 40 Softcare wipes. Transport and packaging are additional. This starter set is not the full care pack.'] },
    ],
  },
  {
    slug: 'community-care-stations', number: '02', title: 'Care, closer to home.', eyebrow: 'Community care stations',
    summary: 'Working towards trusted, local collection points and direct outreach, so essential support can meet families where they are.',
    status: 'Planned', illustration: 'flower', tone: 'sage',
    sections: [
      { heading: 'Rooted in familiar places.', paragraphs: ['We plan to work with public hospitals, maternity clinics, midwives, social workers, and community organisations to find suitable care-station locations. Direct, mobile outreach is also part of the plan.', 'Potential spaces include healthcare and immunisation clinics, Red Cross regional headquarters, Catholic missionary hospitals, churches, mosques, and community halls. These are possible locations, not confirmed partnerships.'] },
      { heading: 'Make limited supplies go further.', paragraphs: ['Our planned approach is one pack per baby per distribution. A simple, private care-station logbook may use a parent’s phone number or a child’s official hospital ID to help prevent duplicate collection.', 'That logbook is not part of this website. We will establish appropriate access and handling arrangements before collection begins. Please do not email hospital IDs or medical details.'] },
      { heading: 'Help us find our roots.', paragraphs: ['If you can introduce a local health worker, offer a suitable space, or support outreach, we would love to hear what might be possible. Hosting arrangements and volunteer roles will be confirmed before any distribution.'] },
    ],
  },
  {
    slug: 'lasting-community-support', number: '03', title: 'A beginning that keeps going.', eyebrow: 'Continuity & community',
    summary: 'Listen to the pilot, learn what works, and develop a practical five-year foundation for ongoing support.',
    status: 'Planned', illustration: 'ribbon', tone: 'butter',
    sections: [
      { heading: 'Learn before we grow.', paragraphs: ['A focused first pilot gives us a chance to understand what families need, what distribution costs, and which local arrangements work. We want that learning to shape the next stage.'] },
      { heading: 'Build for the long run.', paragraphs: ['From month six, once the pilot demonstrates a workable model, our plan is to pursue formal registration with Nigeria’s Corporate Affairs Commission and develop five-year continuity.', 'Future local-area applications and mother-and-child sponsorship pathways are part of that vision. They are not open programmes or financial commitments today.'] },
      { heading: 'Report what we can substantiate.', paragraphs: ['As work progresses, we intend to publish verified distribution figures, actual spend, and lessons from the pilot. Health outcomes will not be inferred from the number of packs distributed.', 'Our long-term vision is a practical safety net that contributes to reducing maternal and newborn mortality. No measured health outcome has been established yet.'] },
    ],
  },
];

export const stories: Story[] = [
  {
    slug: 'a-little-bag-a-softer-beginning', title: 'A little bag. A softer beginning.', category: 'Programme explainer',
    excerpt: 'Why we’re starting with the everyday essentials — and what we hope a RootedRibbons care pack can offer a new family.',
    readTime: '3 min read', illustration: 'tote', tone: 'pink',
    sections: [
      { heading: 'The first days should have room for care.', paragraphs: ['A newborn changes the shape of a day. Feeding, settling, changing, and keeping warm become the rhythm of a family’s life. When the basics are missing, each of those small acts can become harder.', 'RootedRibbons begins with a straightforward idea: emergency baby essentials should be within reach for parents facing immediate hardship.'] },
      { heading: 'Practical, not complicated.', paragraphs: ['Our blueprint brings together delivery essentials, comfort and clothing, sanitation and care, and visual educational support. The intention is not a perfect gift bag; it is useful support for the first days.', 'Before distribution, we will confirm supplies, review clinical items and guidance with health partners, and make collection arrangements clear.'] },
      { heading: 'A plan, with room to listen.', paragraphs: ['We are preparing a Nigeria pilot with a goal of 100–200 mothers. This is not a story of families already served. It is an explanation of the work we are preparing — and an invitation to help shape it thoughtfully.'] },
    ],
  },
  {
    slug: 'the-numbers-behind-the-care', title: 'The numbers behind the care.', category: 'Planning note',
    excerpt: 'What ₦1,230 covers, what it doesn’t, and why a supplier quote should never be mistaken for impact already achieved.',
    readTime: '2 min read', illustration: 'ribbon', tone: 'butter',
    sections: [
      { heading: 'A clear starting figure.', paragraphs: ['The F&F planning quote lists 240 packs of Softcare wipes at ₦96,000 and 240 packs of Maya small diapers at ₦199,200. Together, that is ₦295,200 for 240 starter sets — or ₦1,230 per set.', 'Each set contains 40 wipes and 10 small diapers. The quote excludes transport and packaging. Current prices and availability still need confirmation before purchasing.'] },
      { heading: 'A starter set is not the full pack.', paragraphs: ['Clothing, blankets, delivery supplies, maternity pads, and educational materials belong to the wider care-pack blueprint. The ₦1,230 figure does not cover those items.', 'Our calculator helps visitors understand the scale of a purchasing plan. It is not a checkout, a fundraising total, or a claim that supplies have already been distributed. We are not accepting financial donations yet.'] },
      { heading: 'What we will report.', paragraphs: ['When the pilot operates, planned budgets and actual spending should be shown separately. We intend to share verified distribution figures and explain changes, rather than presenting goals as completed work.'] },
    ],
  },
  {
    slug: 'building-a-care-station', title: 'What makes a care station?', category: 'Planning note',
    excerpt: 'A trusted space, a useful pack, and a fair way to share. Our early thinking on bringing care closer to home.',
    readTime: '3 min read', illustration: 'flower', tone: 'sage',
    sections: [
      { heading: 'Start with trust.', paragraphs: ['A care station should be a place a new parent can find and feel comfortable approaching. Hospitals, local clinics, midwives, and community spaces are among the possible starting points.', 'We have not confirmed care-station locations or distribution dates. References to these settings describe our approach, not active partner organisations.'] },
      { heading: 'Keep it fair and straightforward.', paragraphs: ['Limited supplies need a clear distribution approach. Our planned notice asks parents to take one pack per baby today so that other parents do not go empty. Every pack is for free distribution, not for sale.', 'The planned logbook will be separate from the website. We do not ask parents to submit hospital identification or health information online.'] },
      { heading: 'A community makes it possible.', paragraphs: ['People who know their area can help identify suitable spaces and make useful introductions. Health workers can help us review the plan. Volunteers can offer practical skills.', 'If you would like to discuss a space, a connection, or your time, contact us before making arrangements or sending supplies.'] },
    ],
  },
];

export function getProgram(slug: string) { return programs.find((program) => program.slug === slug); }
export function getStory(slug: string) { return stories.find((story) => story.slug === slug); }
