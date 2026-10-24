import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { stories } from '@/lib/content';
import { seoPages } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.values(seoPages).map(({ path }) => ({ url: new URL(path, site.url).href })),
    ...stories.map((story) => ({ url: `${site.url}/stories/${story.slug}`, ...(story.publishedAt ? { lastModified: story.publishedAt } : {}) })),
  ];
}
