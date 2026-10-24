import { media } from '@/lib/media';
import { evidenceReviewedAt, researchSources, storyResearchSources } from '@/lib/evidence';

type ImageDimensions = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type EditorialImage = ImageDimensions & ({
  kind?: 'photograph';
  caption: string;
  credit: string;
  source: { title: string; url: string };
  licence: { label: string; url: string };
  country: 'Nigeria';
} | { kind: 'illustration' });

export type ContentSection = { heading: string; paragraphs: string[]; items?: string[]; image?: EditorialImage; sources?: { title: string; url: string }[] };
export type Story = {
  slug: string;
  title: string;
  category: 'Research & context' | 'Safer sleep' | 'Community care';
  excerpt: string;
  readTime: string;
  image: EditorialImage;
  publishedAt?: string;
  reviewedAt: string;
  sections: ContentSection[];
};

export const carePacks = [
  { id: 'delivery', number: '01', label: 'A safer arrival', title: 'Delivery essentials', tone: 'butter', description: 'Practical supplies for a cleaner, more prepared beginning.', items: ['Plastic delivery mat', 'Sterile razor blades', 'Surgical gloves', 'Cotton wool', 'Chlorhexidine gel', 'Insecticide-treated mosquito net'] },
  { id: 'comfort', number: '02', label: 'A little warmth', title: 'Comfort & clothing', tone: 'sage', description: 'Soft layers, tiny socks, and something warm to wrap a new life in.', items: ['Sleepsuits', 'Bodysuits, vests, or singlets', 'Baby mittens and socks', 'Caps or beanies', 'Blanket and towels', 'Abada / Ankara cloth'] },
  { id: 'sanitation', number: '03', label: 'Everyday dignity', title: 'Sanitation & care', tone: 'sand', description: 'Everyday care for baby, with mum’s comfort remembered too.', items: ['Reusable cloth nappies / diapers', 'Baby wipes and face cloth', 'Baby soap', 'Vaseline / petroleum jelly', 'Maternity sanitary pads'] },
  { id: 'guidance', number: '04', label: 'Knowledge is care', title: 'A helping hand', tone: 'blush', description: 'Simple, visual guidance to help parents feel more prepared.', items: ['Pictorial breastfeeding guide', 'Kangaroo Mother Care (KMC)', 'Safe sleep guidance', 'Cord-care visuals'] },
] as const;

const storyDrafts: Omit<Story, 'readTime'>[] = [
  {
    slug: 'why-the-first-days-matter', title: 'Why the first days matter.', category: 'Research & context',
    excerpt: 'What Nigeria’s maternal and newborn health figures tell us, and why practical care belongs alongside skilled support.',
    reviewedAt: evidenceReviewedAt, image: media.storyBeginning,
    sections: [
      {
        heading: 'A beginning is more than a moment of birth.',
        paragraphs: [
          'A new baby changes the rhythm of a household. Feeding, changing, washing, resting, and learning to recognise a baby’s needs happen while a mother is recovering herself. Those ordinary routines need time, useful essentials, and people who can offer support. They also sit within a wider picture of maternal and newborn health in Nigeria.',
          'RootedRibbons begins with a practical question: what would make those first days a little more supported for a family facing hardship? To answer responsibly, we need to understand both the evidence about health and the everyday experience of caring for a new baby. The two belong together, but they are not the same thing.',
        ],
      },
      {
        heading: 'What the Nigeria figures actually measure.',
        paragraphs: [
          'The UN maternal mortality estimate published through the World Bank puts Nigeria’s maternal mortality ratio at 993 maternal deaths per 100,000 live births in 2023. A maternal mortality ratio describes deaths related to pregnancy or its management during pregnancy or within 42 days after it ends, excluding accidental or incidental causes. It is not a count of deaths caused by a lack of baby supplies.',
          'The UN Inter-agency Group for Child Mortality Estimation, also published through the World Bank, estimates Nigeria’s neonatal mortality rate at 39 deaths per 1,000 live births in 2024. Neonatal means the first 28 days of life. This measure includes deaths from different causes during that period; it is not a SIDS rate.',
          'These are national estimates from different years, using different denominators. They should not be added together or read as the experience of every state, community, or family. Their value is to make the scale of the need visible while leaving room for the local detail that national averages cannot explain.',
        ],
        sources: [researchSources.maternal, researchSources.newborn],
      },
      {
        heading: 'Why the first month needs skilled care.',
        paragraphs: [
          'WHO identifies premature birth, complications around birth, neonatal infections, and congenital anomalies among the leading causes of newborn deaths globally. These conditions require timely assessment and appropriate care. A baby who is small, unwell, or struggling to feed may need specialist support, not simply more items in a bag.',
          'The same WHO guidance describes essential newborn care as including thermal protection, hygienic skin and cord care, feeding support, and assessment for serious health problems. This helps explain why practical care and clinical care must be connected. Clean clothing can support a daily routine; a trained health worker can assess whether a baby is becoming unwell and arrange treatment.',
          'For families, that connection starts before birth. Knowing where to seek care, having a trusted person to ask, and preparing useful essentials are different parts of the same beginning. Our approach keeps those connections in view rather than treating a pack as a complete answer.',
        ],
        sources: [researchSources.essentialCare], image: media.storyPreparation,
      },
      {
        heading: 'Mum’s recovery belongs in the picture.',
        paragraphs: [
          'WHO’s postnatal recommendations cover the first six weeks after birth and address the mother’s physical recovery, emotional wellbeing, feeding support, and the baby’s health. The recommendations include continuing contact with health services after the birth itself. A family’s need for care does not end when they leave a maternity facility.',
          'That is why RootedRibbons keeps mum’s comfort alongside the baby’s needs. Maternity pads, clean everyday supplies, and clear information recognise that recovery has practical demands. A respectful conversation also creates space for a mother to say what she needs, instead of assuming that every household has the same circumstances.',
          'Practical support is most useful when it makes room for rest, questions, and appropriate help. It should not leave a mother feeling that she must manage everything alone because she has received some essentials.',
        ],
        sources: [researchSources.postnatal], image: media.storySuppliesDetail,
      },
      {
        heading: 'Why access and dignity matter.',
        paragraphs: [
          'WHO describes barriers to maternal care that include income and social inequality, shortages of trained staff and medical supplies, and poor-quality or disrespectful care. These are not problems a household can solve just by being more prepared. They involve services, resources, and how people are treated.',
          'Our practical response is to help put everyday essentials within reach and encourage useful local connections. A welcoming introduction or a clear collection arrangement may make participation easier. It does not replace transport to a hospital, emergency treatment, or skilled maternity care. Understanding the difference helps us concentrate on a useful role within a much wider system of support.',
        ],
        sources: [researchSources.maternalCare],
      },
      {
        heading: 'Birth rates are a different question.',
        paragraphs: [
          'Natality means births. A crude birth rate usually counts live births per 1,000 people in the population during a year. A neonatal mortality rate counts deaths before 28 days per 1,000 live births. The similar words describe different things: how many babies are born, and the risk of dying in the newborn period.',
          'Birth numbers can help services plan the scale of provision. For explaining our mission, the more useful questions are what families need, which barriers they face, and how practical help can sit alongside good care. A high birth rate by itself does not tell us which family needs assistance or what that assistance should look like.',
        ],
      },
      {
        heading: 'Where a little bag can make a practical difference.',
        paragraphs: [
          'A clean nappy, a suitable outfit, or a maternity pad answers a specific everyday need. Bringing those items together with clear information is the purpose of our care-pack approach. The goal is a family with more useful basics close to hand and a little less to organise during a demanding transition.',
          'The mortality figures explain why maternal and newborn wellbeing deserves sustained attention. They do not measure the impact of RootedRibbons, and they cannot establish that care packs reduce deaths. Our commitment begins with thoughtful essentials, dignity, and connections that support families alongside the skilled services they need.',
        ],
      },
    ],
  },
  {
    slug: 'safer-sleep-and-sids', title: 'Safer sleep, clearer guidance.', category: 'Safer sleep',
    excerpt: 'Understanding SIDS, other sleep-related risks, and the everyday steps that help create a clearer space for rest.',
    reviewedAt: evidenceReviewedAt, image: media.storySleep,
    sections: [
      {
        heading: 'Start with understanding, not fear.',
        paragraphs: [
          'Sleep advice can feel confusing when a family is tired, receiving different suggestions, and working with the space available at home. Clear information should help parents and everyone around them make practical decisions. It should not turn a conversation about care into blame or suggest that buying a particular product guarantees safety.',
          'This article draws on the US National Institutes of Health Safe to Sleep campaign, which explains recommendations based on the American Academy of Pediatrics. The guidance concerns infant sleep; it is not a description of Nigeria’s newborn mortality rate. A baby’s health worker can help a family discuss individual needs, including care for a baby born early or with a health condition.',
        ],
        sources: [researchSources.safeSleep],
      },
      {
        heading: 'SIDS is not the name for every infant death.',
        paragraphs: [
          'Sudden infant death syndrome (SIDS) describes the sudden death of a baby younger than one year that remains unexplained after a full investigation, including the medical history, a post-mortem examination, and the circumstances of the death. It is a specific classification, not a label that can be applied simply because a baby died during sleep.',
          'Sudden unexpected infant death is a broader term. It includes deaths whose cause is eventually identified as well as deaths that remain unexplained. Accidental suffocation, for example, is different from SIDS even though both can be discussed when considering sleep-related risks.',
          'Neonatal mortality is different again: it describes deaths from any cause in the first 28 days of life. SIDS concerns babies under one year, so the terms cover different time periods as well as different causes. US sleep-related death statistics should not be presented as Nigerian figures. Here, the focus is the guidance and its practical meaning, not an unverified local SIDS estimate.',
        ],
        sources: [storyResearchSources.sids],
      },
      {
        heading: 'The core routine: back, firm, flat, and clear.',
        paragraphs: [
          'NIH recommends placing babies on their backs for every nap and night-time sleep, on a firm, flat, level sleep surface in a cot, bassinet, or other infant sleep space that meets applicable safety standards. The mattress should be covered only by a fitted sheet. Side sleeping is not a safer alternative to back sleeping.',
          'The reason for a clear space is practical: pillows, loose blankets, toys, padded bumpers, and other soft objects can obstruct breathing or create entrapment and strangulation risks. A cot can look bare to an adult and still be a more suitable sleep environment for a baby. Spare clothes and cloths belong outside it, ready for changing and washing rather than stored around a sleeping infant.',
        ],
        items: [
          'Place your baby on their back for every sleep.',
          'Use a firm, flat, level mattress covered only with a fitted sheet.',
          'Keep pillows, loose blankets, toys, and other soft items out of the sleep space.',
          'Keep your baby’s head and face uncovered and dress them for the room temperature.',
        ],
        sources: [researchSources.safeSleep, storyResearchSources.sleepEnvironment],
      },
      {
        heading: 'Close enough to care, in a separate sleep space.',
        paragraphs: [
          'Room sharing means a baby sleeps in the same room as a parent or caregiver, but on their own infant sleep surface. NIH recommends room sharing for at least the first six months. Having a cot or bassinet nearby can make checking, feeding, and comforting easier without making an adult bed the baby’s regular sleep space.',
          'Feeding and settling often happen when adults are exhausted. After feeding or comforting, return the baby to their separate sleep space before you go to sleep. Sofas and armchairs are especially dangerous places to fall asleep with a baby. If you do fall asleep while feeding in bed, move the baby back to their own sleep space as soon as you wake.',
          'These conversations are most useful when they acknowledge real homes and tired caregivers. A partner, grandparent, or other trusted person can help with the surrounding tasks, and all regular caregivers should understand the same sleep routine.',
        ],
        sources: [storyResearchSources.sleepEnvironment],
      },
      {
        heading: 'Warmth does not mean more bedding.',
        paragraphs: [
          'Clothing and blankets have everyday uses, but including an item in a care pack does not make it suitable to leave in a cot during sleep. NIH recommends avoiding overheating, keeping a baby’s head and face uncovered, and using suitable sleep clothing rather than loose bedding in the sleep space.',
          'Swaddling is not a way to prevent SIDS. If a family swaddles, back sleeping still matters, and swaddling should stop as soon as the baby shows signs of trying to roll. Weighted swaddles and weighted blankets are not recommended. Choosing an appropriate routine is about the baby’s development and the environment, not making a sleeping space look cosy for a picture.',
          'The same guidance recommends a smoke- and vape-free environment. It also advises against monitors, wedges, or other products marketed as a way to prevent SIDS. No product can make that promise.',
        ],
        sources: [researchSources.safeSleep],
      },
      {
        heading: 'Why information belongs beside essentials.',
        paragraphs: [
          'For RootedRibbons, safer-sleep information belongs within the helping-hand part of a care pack. A useful explanation should show the difference between items for washing, changing, and supervised care, and what belongs in a baby’s sleep space. Guidance is more helpful when it is understandable to the people who will actually care for the baby.',
          'These recommendations reduce risk; they cannot remove every risk or explain an individual family’s loss. Compassion matters as much as clarity. Our role is to share dependable information and encourage questions with health workers, while keeping the focus on practical care rather than product claims or fear.',
        ],
      },
    ],
  },
  {
    slug: 'building-a-care-station', title: 'What makes a care station?', category: 'Community care',
    excerpt: 'The thinking behind local donation hubs: listening to families, connecting useful supplies, and making room for shared care.',
    reviewedAt: evidenceReviewedAt, image: media.storyCommunity,
    sections: [
      {
        heading: 'A useful place begins with a useful connection.',
        paragraphs: [
          'A care station can begin as a local donation hub: a welcoming place where people bring agreed baby essentials, ready to be checked, organised, and collected for care packs. It is a way for neighbours, workplaces, faith groups, and local organisations to turn an intention to help into something practical.',
          'The important feature is not a particular kind of building. It is a clear connection between the people offering items, the people receiving them, and the team arranging their onward use. A large pile of donations is not automatically useful. A modest collection of appropriate essentials, received and handled thoughtfully, can be much easier to put to work.',
        ],
      },
      {
        heading: 'Why local knowledge matters.',
        paragraphs: [
          'WHO’s maternal health guidance describes barriers that extend beyond medical knowledge, including income, unequal access to services, and how respectfully people are treated. Local people can help explain the practical detail behind those barriers: which spaces are familiar, when people can visit, what languages are used, and whom families trust.',
          'Listening does not mean assuming that one community representative speaks for everyone. Parents, caregivers, health workers, and potential hosts may notice different needs. A useful community approach makes room for those differences before deciding what a collection point should offer or how families might connect with support.',
          'For RootedRibbons, this is a reason to build relationships before making arrangements. It helps keep the focus on what is useful in a particular place rather than repeating a model simply because it worked somewhere else.',
        ],
        sources: [researchSources.maternalCare],
      },
      {
        heading: 'What community research can tell us.',
        paragraphs: [
          'WHO has published guidance on facilitated participatory learning and action cycles with women’s groups for maternal and newborn health. That approach involves groups identifying problems, considering possible responses, taking action, and reviewing what happens. It is structured participation, not simply asking people to attend a meeting or bring donations.',
          'The relevant lesson for our planning is the importance of listening and shared problem-solving. The research concerns a defined intervention in particular settings. It does not establish that a RootedRibbons donation hub will produce the same health outcomes, or that opening a collection point by itself reduces maternal or newborn deaths.',
          'A donation hub has a more immediate purpose: making it easier to receive and organise useful essentials through local connections. Keeping that purpose clear helps hosts understand what they are offering and allows the work to develop around actual experience rather than borrowed impact claims.',
        ],
        sources: [storyResearchSources.communityParticipation],
      },
      {
        heading: 'From a donated item to a useful contribution.',
        paragraphs: [
          'Thoughtful collection begins before an item arrives. Donors need to know which essentials are being requested, what condition they should be in, and how to arrange a drop-off. Hosts need somewhere clean and dry to keep items, and a clear agreement about collection. These ordinary details make the difference between a kind offer and a contribution that can actually be used.',
          'Checking, sorting, folding, and packing are valuable forms of volunteering. They help keep different sizes and item types organised and allow questions about suitability to be resolved before supplies move on. People who cannot host a hub may still be able to help with one of these tasks or connect a local supplier with the team.',
        ],
        image: media.storyPacking,
      },
      {
        heading: 'A hub for donations is not automatically a collection service for families.',
        paragraphs: [
          'Receiving donated supplies and helping families collect care packs are different activities. A space may be suitable for one without being suitable for the other. If a proposed care station will also support family collections, those arrangements should be discussed with the RootedRibbons team and shaped around local needs.',
          'A respectful welcome means clear information, a chance to ask questions, and privacy. People should not have to share a personal story publicly or appear in photographs to be treated with dignity. Equally, hosts should know what they can offer and whom to contact when a question falls outside their role.',
          'A health-worker connection can be valuable, but a donation hub is not a substitute for postnatal checkups, clinical assessment, or emergency care. WHO’s postnatal guidance covers both mothers and babies and includes continuing contact with health services. Local practical help should sit alongside that care, not blur the distinction.',
        ],
        sources: [researchSources.postnatal],
      },
      {
        heading: 'Could you offer a space near you?',
        paragraphs: [
          'A workplace, faith community, clinic, or local organisation could start the conversation. You might have a suitable room or storage area, someone available to receive agreed supplies, or a relationship with a group that wants to contribute. An introduction can be useful even when you cannot offer the space yourself.',
          'Tell us where you are, what space is available, when someone could receive items, and who would be the main contact. Together, we can discuss suitable donations, storage, drop-off information, and onward collection before a hub opens. This gives both the host and donors a clear way to participate.',
          'The invitation is to build something useful locally: a place where practical offers can be connected with thoughtful care. Starting with a conversation leaves room to understand what a host can realistically offer and what families in the area may need.',
        ],
      },
    ],
  },
];

export const stories: Story[] = storyDrafts.map((story) => {
  const words = story.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.items ?? [])]).join(' ').split(/\s+/).length;
  return { ...story, readTime: `${Math.ceil(words / 200)} min read` };
});

export function getStory(slug: string) { return stories.find((story) => story.slug === slug); }
