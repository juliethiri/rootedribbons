import type { Story } from '@/lib/content';
import { pageMetadata, site } from '@/lib/site';

export const seoPages = {
  home: { path: '/', title: 'Baby Essentials for Mothers & Newborns in Nigeria', description: 'Free baby essentials for mothers and newborns in Nigeria. Explore RootedRibbons care packs and help through volunteering, supplies, and local connections.' },
  why: { path: '/our-why', title: 'Our Mission & Maternal Care in Nigeria', description: 'Discover the mission behind RootedRibbons, the need for maternal and newborn support in Nigeria, and why practical essentials and community care matter.' },
  work: { path: '/our-work', title: 'Care Packs for Mothers & Newborns', description: 'Explore RootedRibbons care packs: baby clothing, blankets, delivery supplies, everyday care for mum, and guidance, supported by community connections.' },
  involved: { path: '/get-involved', title: 'Volunteer, Share Supplies & Partner With Us', description: 'Help mothers and newborns in Nigeria. Volunteer your time, contribute baby essentials, or introduce a community partner or welcoming local space.' },
  stories: { path: '/stories', title: 'Research, Safer Sleep & Community Care', description: 'Explore the evidence behind maternal and newborn care in Nigeria, practical guidance on safer sleep and SIDS, and the role of local donation hubs.' },
  privacy: { path: '/privacy', title: 'Privacy Policy', description: 'Read how RootedRibbons uses and retains website and enquiry information, works with service providers, and handles privacy rights and requests.' },
} as const;

export type SeoPage = keyof typeof seoPages;
export const absoluteUrl = (path: string) => new URL(path, `${site.url}/`).href;

export function metadataForPage(page: SeoPage) {
  const { title, description, path } = seoPages[page];
  return pageMetadata(title, description, path);
}

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': organizationId,
      name: site.name, url: site.url, description: site.description,
      logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/rooted-ribbons-green.png') },
      areaServed: { '@type': 'Country', name: 'Nigeria' },
    },
    {
      '@type': 'WebSite', '@id': websiteId, url: site.url,
      name: site.name, inLanguage: 'en-NG', publisher: { '@id': organizationId },
    },
  ],
};

function breadcrumbs(items: { title: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(items.at(-1)!.path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.title, item: absoluteUrl(item.path),
    })),
  };
}

export function pageSchema(page: SeoPage) {
  const { path, title, description } = seoPages[page];
  const trail = breadcrumbs([{ title: 'Home', path: '/' }, { title, path }]);
  return {
    '@context': 'https://schema.org',
    '@graph': [{
      '@type': page === 'stories' ? 'CollectionPage' : page === 'why' ? 'AboutPage' : 'WebPage',
      '@id': `${absoluteUrl(path)}#webpage`, url: absoluteUrl(path),
      name: title, description, inLanguage: 'en-NG', isPartOf: { '@id': websiteId },
      about: { '@id': organizationId },
      ...(page !== 'home' ? { breadcrumb: { '@id': trail['@id'] } } : {}),
    }, ...(page !== 'home' ? [trail] : [])],
  };
}

export function storySchema(story: Story) {
  const path = `/stories/${story.slug}`;
  const url = absoluteUrl(path);
  const trail = breadcrumbs([{ title: 'Home', path: '/' }, { title: 'Stories & updates', path: '/stories' }, { title: story.title, path }]);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: story.title,
        description: story.excerpt, inLanguage: 'en-NG', isPartOf: { '@id': websiteId },
        breadcrumb: { '@id': trail['@id'] }, mainEntity: { '@id': `${url}#article` },
      },
      {
        '@type': 'Article', '@id': `${url}#article`, headline: story.title,
        description: story.excerpt, articleSection: story.category, inLanguage: 'en-NG',
        mainEntityOfPage: { '@id': `${url}#webpage` },
        author: { '@id': organizationId }, publisher: { '@id': organizationId },
        image: absoluteUrl(story.image.src),
        ...(story.publishedAt ? { datePublished: story.publishedAt } : {}),
      },
      trail,
    ],
  };
}
