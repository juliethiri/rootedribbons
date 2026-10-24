import type { Metadata } from 'next';

export const site = {
  name: 'RootedRibbons',
  url: 'https://rootedribbons.com',
  description: 'Free baby essentials for mothers and newborns in Nigeria. Help build a community safety net through care packs, practical supplies, and local connections.',
};

export const navigation = [
  { href: '/our-why', label: 'Our why' },
  { href: '/our-work', label: 'Our work' },
  { href: '/get-involved', label: 'Get involved' },
  { href: '/stories', label: 'Stories & updates' },
];

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle, description, url: path, type: 'website',
      siteName: site.name, locale: 'en_NG',
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'RootedRibbons: A little care. A better beginning. Free essentials for mothers and newborns in Nigeria.' }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [{ url: '/opengraph-image', alt: 'RootedRibbons: A little care. A better beginning. Free essentials for mothers and newborns in Nigeria.' }] },
  };
}
