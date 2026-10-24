// Reviewed 24 October 2026. Keep the observation year, denominator, and geography
// with each statistic. These describe population needs, not programme outcomes.
export const evidenceReviewedAt = '2026-10-24';

export const researchSources = {
  maternal: {
    title: 'Nigeria: maternal mortality ratio, modelled estimate',
    publisher: 'UN maternal mortality estimation group, via World Bank',
    detail: '2023: 993 maternal deaths per 100,000 live births. Indicator SH.STA.MMRT.',
    url: 'https://data.worldbank.org/indicator/SH.STA.MMRT?locations=NG',
  },
  newborn: {
    title: 'Nigeria: neonatal mortality rate',
    publisher: 'UN Inter-agency Group for Child Mortality Estimation, via World Bank',
    detail: '2024: 39 deaths before 28 days of age per 1,000 live births. Indicator SH.DYN.NMRT.',
    url: 'https://data.worldbank.org/indicator/SH.DYN.NMRT?locations=NG',
  },
  postnatal: {
    title: 'Quality care in the first weeks after childbirth',
    publisher: 'World Health Organization, 30 March 2022',
    detail: 'The first six weeks, postnatal contacts, recovery, partner involvement, and emotional support.',
    url: 'https://www.who.int/news/item/30-03-2022-who-urges-quality-care-for-women-and-newborns-in-critical-first-weeks-after-childbirth',
  },
  essentialCare: {
    title: 'Newborn mortality and essential newborn care',
    publisher: 'World Health Organization, 14 March 2024',
    detail: 'Warmth, hygienic care, feeding support, skilled care, and timely access to treatment.',
    url: 'https://www.who.int/news-room/fact-sheets/detail/newborn-mortality',
  },
  maternalCare: {
    title: 'Maternal mortality: causes and barriers to care',
    publisher: 'World Health Organization, 7 April 2025',
    detail: 'Quality care before, during, and after birth, and inequalities in access to services.',
    url: 'https://www.who.int/news-room/fact-sheets/detail/maternal-mortality',
  },
  mentalHealth: {
    title: 'Perinatal mental health',
    publisher: 'World Health Organization',
    detail: 'Maternal wellbeing, the role of social support, and access to treatment.',
    url: 'https://www.who.int/teams/mental-health-and-substance-use/promotion-prevention/maternal-mental-health',
  },
  feeding: {
    title: 'Breastfeeding and skilled feeding support',
    publisher: 'World Health Organization',
    detail: 'WHO and UNICEF recommendations and the importance of support from trained health workers.',
    url: 'https://www.who.int/health-topics/breastfeeding',
  },
  safeSleep: {
    title: 'Safer sleep: ways to reduce a baby’s risk',
    publisher: 'US National Institutes of Health, Safe to Sleep',
    detail: 'Back sleeping, a firm and clear sleep surface, room sharing, and reducing the risk of SIDS and other sleep-related infant deaths.',
    url: 'https://safetosleep.nichd.nih.gov/reduce-risk/reduce',
  },
} as const;

export type ResearchSourceId = keyof typeof researchSources;

export const storyResearchSources = {
  sids: {
    title: 'NIH: what SIDS means, and how it differs from other infant deaths',
    url: 'https://safetosleep.nichd.nih.gov/about/sids-definition',
  },
  sleepEnvironment: {
    title: 'NIH: a safer sleep environment for babies',
    url: 'https://safetosleep.nichd.nih.gov/reduce-risk/safe-sleep-environment',
  },
  communityParticipation: {
    title: 'WHO: community participation through facilitated women’s groups, 2014',
    url: 'https://www.who.int/publications/i/item/9789241507271',
  },
} as const;

export const whyStatistics = [
  { value: '993', unit: 'per 100,000 live births', label: 'Estimated maternal deaths in Nigeria, 2023.', source: 'maternal' },
  { value: '39', unit: 'per 1,000 live births', label: 'Estimated newborn deaths in Nigeria before 28 days of age, 2024.', source: 'newborn' },
  { value: '6 weeks', unit: 'of postnatal care', label: 'The period covered by WHO’s postnatal care recommendations for mothers and newborns.', source: 'postnatal' },
] as const;
