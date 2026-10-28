import type { Metadata } from 'next';

export const site = {
  name: 'RootedRibbons',
  url: 'https://rootedribbons.com',
  description: 'Maternal and baby essentials and support for families across the country. Help bring care through community support.',
};

export const navigation = [
  { href: '/our-why', label: 'Our why' },
  { href: '/our-work', label: 'What we do' },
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
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'RootedRibbons: A little care. A better beginning. Everyday essentials for mothers and newborns across the country.' }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [{ url: '/opengraph-image', alt: 'RootedRibbons: A little care. A better beginning. Everyday essentials for mothers and newborns across the country.' }] },
  };
}
