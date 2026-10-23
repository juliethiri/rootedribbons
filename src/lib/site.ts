import type { Metadata } from 'next';

export const site = {
  name: 'RootedRibbons',
  url: 'https://rootedribbons.vercel.app',
  tagline: 'Nurturing first steps',
  description: 'A community safety net in Nigeria, preparing free emergency essentials for mothers and newborns. Rooted in community. Wrapped in care.',
};

export const navigation = [
  { href: '/about', label: 'About' },
  { href: '/our-work', label: 'Our work' },
  { href: '/get-involved', label: 'Get involved' },
  { href: '/stories', label: 'Stories & updates' },
];

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, type: 'website' },
  };
}
