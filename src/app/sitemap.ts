import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { programs, stories } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/our-work', '/get-involved', '/stories', '/contact', '/privacy', ...programs.map((program) => `/our-work/${program.slug}`), ...stories.map((story) => `/stories/${story.slug}`)];
  return routes.map((path) => ({ url: `${site.url}${path}`, changeFrequency: 'monthly', priority: path === '' ? 1 : 0.7 }));
}
