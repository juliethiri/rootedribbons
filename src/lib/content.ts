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
  { id: 'maternal', number: '01', label: 'Mum matters, too', title: 'Maternal care', tone: 'butter', description: 'Everyday hygiene and comfort for a mother recovering after birth.', items: ['Maternity sanitary pads', 'Cotton underwear in a range of sizes', 'Ankara wrapper', 'Bathing soap', 'Laundry detergent'] },
  { id: 'sanitation', number: '02', label: 'Clean changes', title: 'Baby hygiene', tone: 'sand', description: 'Changing and washing supplies for everyday family life.', items: ['Nappies (diapers) in a range of sizes', 'Baby wipes', 'Baby soap'] },
  { id: 'comfort', number: '03', label: 'A little comfort', title: 'Baby clothing', tone: 'sage', description: 'Simple clothes and cloths in sizes a baby can use.', items: ['Baby vests or singlets', 'Simple baby outfits in a range of sizes', 'Baby towels', 'Burp cloths'] },
  { id: 'guidance', number: '04', label: 'Someone to turn to', title: 'Practical support', tone: 'blush', description: 'Clear information and local connections for questions about caring for a new baby.', items: ['Visual breastfeeding information', 'Safer-sleep guidance', 'Cord-care information agreed with health workers', 'Connections to local maternal and newborn services'] },
] as const;

const storyDrafts: Omit<Story, 'readTime'>[] = [
  {
    slug: 'why-the-first-days-matter', title: 'Why the first days matter.', category: 'Research & context',
    excerpt: 'What Nigeria’s maternal and newborn health figures tell us, and why practical care belongs alongside skilled support.',
    reviewedAt: evidenceReviewedAt, image: media.storyBeginning,
    sections: [
      {
        heading: 'The first days are full of ordinary tasks.',
        paragraphs: [
          'A new baby changes the rhythm of a household. Feeding, changing, washing, resting, and learning to recognise a baby’s needs happen while a mother is recovering herself. Those routines need time, useful essentials, and people who can lend a hand. They also sit within a wider picture of maternal and newborn health in Nigeria.',
          'RootedRibbons begins with a practical question: what would make those first days easier for a family welcoming a new baby? To answer responsibly, we need to understand both the evidence about health and the everyday experience of caring for a new baby. The two belong together, but they are not the same thing.',
        ],
      },
      {
        heading: 'What the Nigeria figures actually measure.',
        paragraphs: [
          'The UN maternal mortality estimate published through the World Bank puts Nigeria’s maternal mortality ratio at 993 maternal deaths per 100,000 live births in 2023. A maternal mortality ratio describes deaths related to pregnancy or its management during pregnancy or within 42 days after it ends, excluding accidental or incidental causes. It is not a count of deaths caused by a lack of baby supplies.',
          'The UN Inter-agency Group for Child Mortality Estimation, also published through the World Bank, estimates Nigeria’s neonatal mortality rate at 39 deaths per 1,000 live births in 2024. Neonatal means the first 28 days of life. This measure includes deaths from different causes during that period; it is not a SIDS rate.',
          'These are national estimates from different years, using different denominators. They should not be added together or read as the experience of every state, community, or family. They show the scale of the need, not what every household faces.',
        ],
        sources: [researchSources.maternal, researchSources.newborn],
      },
      {
        heading: 'Why the first month needs skilled care.',
        paragraphs: [
          'WHO identifies premature birth, complications around birth, neonatal infections, and congenital anomalies among the leading causes of newborn deaths globally. These conditions require timely assessment and appropriate care. A baby who is small, unwell, or struggling to feed may need specialist support, not simply more items in a bag.',
          'The same WHO guidance describes essential newborn care as including thermal protection, hygienic skin and cord care, feeding support, and assessment for serious health problems. This helps explain why practical care and clinical care must be connected. Clean clothing can support a daily routine; a trained health worker can assess whether a baby is becoming unwell and arrange treatment.',
          'For families, that connection starts before birth. Knowing where to seek care, having a trusted person to ask, and preparing useful essentials are different parts of the same beginning. We keep those connections in view rather than treating a pack as a complete answer.',
        ],
        sources: [researchSources.essentialCare], image: media.storyPreparation,
      },
      {
        heading: 'Mum’s recovery belongs in the picture.',
        paragraphs: [
          'WHO’s postnatal recommendations cover the first six weeks after birth and address the mother’s physical recovery, emotional wellbeing, feeding support, and the baby’s health. The recommendations include continuing contact with health services after the birth itself. A family’s need for care does not end when they leave a maternity facility.',
          'That is why RootedRibbons keeps mum’s comfort alongside the baby’s needs. Everyday essentials and clear information recognise that recovery has practical demands. A respectful conversation also creates space for a mother to say what she needs, instead of assuming that every household has the same circumstances.',
          'Practical support should make rest and questions easier. It should not leave a mother feeling that she must manage everything alone because she has received some essentials.',
        ],
        sources: [researchSources.postnatal], image: media.storySuppliesDetail,
      },
      {
        heading: 'Why access and dignity matter.',
        paragraphs: [
          'WHO describes barriers to maternal care that include income and social inequality, shortages of trained staff and medical supplies, and poor-quality or disrespectful care. These are not problems a household can solve just by being more prepared. They involve services, resources, and how people are treated.',
          'In practice, we help put everyday essentials within reach and encourage useful local connections. A welcoming introduction or a clear collection arrangement may make participation easier. It does not replace transport to a hospital, emergency treatment, or skilled maternity care. Understanding the difference keeps our role clear.',
        ],
        sources: [researchSources.maternalCare],
      },
      {
        heading: 'Birth rates are a different question.',
        paragraphs: [
          'Natality means births. A crude birth rate usually counts live births per 1,000 people in the population during a year. A neonatal mortality rate counts deaths before 28 days per 1,000 live births. The similar words describe different things: how many babies are born, and the risk of dying in the newborn period.',
          'Birth numbers can help services plan how much care is needed. For explaining our mission, the more useful questions are what families need, which barriers they face, and how practical help can sit alongside good care. A high birth rate by itself does not tell us which family needs assistance or what that assistance should look like.',
        ],
      },
      {
        heading: 'Where everyday essentials can make a practical difference.',
        paragraphs: [
          'A clean nappy, a suitable outfit, or a maternity pad answers a specific everyday need. That is what our essentials work is for: useful items, clear information, and a chance to listen, rather than assume that every mother needs the same bag.',
          'The mortality figures explain why maternal and newborn wellbeing deserves sustained attention. They do not measure the impact of RootedRibbons, and they cannot establish that essentials distributions reduce deaths. We start with useful supplies and clear information, alongside the skilled services families need.',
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
          'Clothing and blankets have everyday uses, but offering an item as an everyday essential does not make it suitable to leave in a cot during sleep. NIH recommends avoiding overheating, keeping a baby’s head and face uncovered, and using suitable sleep clothing rather than loose bedding in the sleep space.',
          'Swaddling is not a way to prevent SIDS. If a family swaddles, back sleeping still matters, and swaddling should stop as soon as the baby shows signs of trying to roll. Weighted swaddles and weighted blankets are not recommended. Choosing an appropriate routine is about the baby’s development and the environment, not making a sleeping space look cosy for a picture.',
          'The same guidance recommends a smoke- and vape-free environment. It also advises against monitors, wedges, or other products marketed as a way to prevent SIDS. No product can make that promise.',
        ],
        sources: [researchSources.safeSleep],
      },
      {
        heading: 'Why information belongs beside essentials.',
        paragraphs: [
          'For RootedRibbons, safer-sleep information belongs alongside everyday essentials at community pop-ups. A useful explanation should show the difference between items for washing, changing, and supervised care, and what belongs in a baby’s sleep space. Guidance is more helpful when it is understandable to the people who will actually care for the baby.',
          'These recommendations reduce risk; they cannot remove every risk or explain an individual family’s loss. Compassion matters as much as clarity. Our role is to share dependable information and encourage questions with health workers, while keeping the focus on practical care rather than product claims or fear.',
        ],
      },
    ],
  },
  {
    slug: 'bringing-essentials-closer', title: 'Bringing essentials closer.', category: 'Community care',
    excerpt: 'How locally hosted pop-ups connect mothers with useful essentials, a personal welcome, and practical support.',
    reviewedAt: evidenceReviewedAt, image: media.storyCommunity,
    sections: [
      {
        heading: 'A simple idea, shaped around local life.',
        paragraphs: [
          'A mother needs practical supplies for herself. Another needs the basics for her baby. RootedRibbons begins with those immediate, ordinary needs. Our locally hosted pop-ups are sessions where families can collect essentials, ask questions, and find practical information.',
          'The idea grew from seeing baby supplies offered through the UK’s Nappy Nook. In Nigeria, we need to shape it with the people and places involved. We begin with a familiar venue, a prepared host, and a useful selection of supplies.',
        ],
      },
      {
        heading: 'Why local knowledge matters.',
        paragraphs: [
          'WHO’s maternal health guidance describes barriers that extend beyond medical knowledge, including income, unequal access to services, and how respectfully people are treated. Local people can help explain the practical detail behind those barriers: which spaces are familiar, when people can visit, what languages are used, and whom families trust.',
          'Listening does not mean assuming that one community representative speaks for everyone. Mothers, caregivers, health workers, and potential hosts may notice different needs. A clinic session fits around an existing visit, while a faith or community venue is familiar to families who do not attend that clinic. Neither automatically reaches everyone.',
          'For RootedRibbons, this is a reason to ask about travel, timing, language, and who might be missed. Those conversations help determine whether a venue makes practical help easier to reach.',
        ],
        sources: [researchSources.maternalCare],
      },
      {
        heading: 'Listening is part of the work.',
        paragraphs: [
          'WHO has published guidance on facilitated participatory learning and action cycles with women’s groups for maternal and newborn health. That approach involves groups identifying problems, considering possible responses, taking action, and reviewing what happens. It is structured participation, not simply asking people to attend a meeting or bring donations.',
          'The useful lesson for us is to ask mothers what they know and solve problems together. That research concerns a defined intervention, rather than essentials pop-ups. It cannot establish the health outcomes of a RootedRibbons session.',
          'Our immediate purpose is straightforward: ease the pressure of finding useful supplies. Asking what helped, what was missing, and what was difficult to access gives mothers a role in shaping the next session.',
        ],
        sources: [storyResearchSources.communityParticipation],
      },
      {
        heading: 'Useful items, rather than an identical bag.',
        paragraphs: [
          'Our starting selection centres on essentials for mothers and babies. A mother’s needs belong beside her baby’s, not as an afterthought. A range of sizes matters, and the selection should respond to local needs and what supplies are available.',
          'Donors can help by checking requested items with the team before sending them. Sealed hygiene products and clean, good-condition items are more useful than an unsorted assortment. Checking, sorting, and preparing supplies all help, even if you cannot attend a pop-up.',
        ],
        image: media.storyPacking,
      },
      {
        heading: 'A personal welcome, with dignity.',
        paragraphs: [
          'A church, mosque, clinic, or community hall could host a session. The aim is practical support, regardless of faith, with a chance to say what they need. Receiving help should not depend on taking part in worship or being willing to appear in a photograph.',
          'A respectful welcome means clear information, a chance to ask questions, and privacy. People should not have to share a personal story publicly or appear in photographs to be treated with dignity. Hosts should also know what they can offer and who to contact when a question falls outside their role.',
          'Connections with health workers can help families find appropriate support. WHO’s postnatal guidance covers both mothers and babies and includes continuing contact with health services. A pop-up can share clear information and local contacts, while clinical assessment and treatment remain with qualified services.',
        ],
        sources: [researchSources.postnatal],
      },
      {
        heading: 'Returning with care.',
        paragraphs: [
          'Going back to the same community helps us learn, build trust, and notice what is changing. We plan to return to the same hosts, agree arrangements, and share clear information about each session. One good visit matters, and coming back helps us understand what families need.',
          'Could you introduce a host, help organise supplies, or offer time locally? Tell us where you are and what you could offer. A conversation about the space, access, and local needs is a good place to start.',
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
