import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { PageHero } from '@/components/page-hero';
import { EditorialBody } from '@/components/editorial-body';
import { StoryCard } from '@/components/content-cards';
import { SectionHeading } from '@/components/section-heading';
import { ButtonLink, type PageAction } from '@/components/ui/button';
import { CallToAction } from '@/components/call-to-action';
import { getStory, stories } from '@/lib/content';
import { pageMetadata } from '@/lib/site';
import { storySchema } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';

export const dynamicParams = false;
export function generateStaticParams() { return stories.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  const metadata = pageMetadata(story.title, story.excerpt, `/stories/${story.slug}`);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: 'article', ...(story.publishedAt ? { publishedTime: story.publishedAt } : {}) } };
}
export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();
  const portrait = story.image.height > story.image.width;
  const storyCtas: Record<string, { eyebrow: string; title: ReactNode; note: string; primary: PageAction }> = {
    'why-the-first-days-matter': {
      eyebrow: 'FROM EVIDENCE TO EVERYDAY CARE',
      title: <>Understand the need.<br /><em>Find a useful role.</em></>,
      note: 'Explore the care-pack approach and the everyday needs each category is designed around.',
      primary: { href: '/our-work#care-packs', label: 'Explore the care pack' },
    },
    'safer-sleep-and-sids': {
      eyebrow: 'KEEP LEARNING',
      title: <>Clear information.<br /><em>Everyday care.</em></>,
      note: 'Explore the NIH guidance on sleep spaces, feeding, and the routines that help reduce sleep-related risks.',
      primary: { href: 'https://safetosleep.nichd.nih.gov/reduce-risk/reduce', label: 'Read the safer-sleep guidance' },
    },
    'building-a-care-station': {
      eyebrow: 'MAKE ROOM FOR CARE',
      title: <>A welcoming space.<br /><em>A closer connection.</em></>,
      note: 'Offer a local donation hub, or introduce a space where neighbours could contribute baby essentials.',
      primary: { contact: true, label: 'Discuss hosting a care station' },
    },
  };
  const cta = storyCtas[story.slug];
  return <><StructuredData data={storySchema(story)} /><article><PageHero eyebrow={`${story.category} · ${story.readTime}`} title={story.title} description={story.excerpt} image={story.image} focus={portrait ? '50% 28%' : '50% 50%'} /><div className="wrap breadcrumb"><ButtonLink href="/stories" variant="text" arrow="←">All stories & updates</ButtonLink></div><div className="wrap article-layout"><aside><p className="eyebrow">ROOTEDRIBBONS JOURNAL</p><p>{story.category}</p><p>{story.readTime}</p><p>Sources reviewed<br /><time dateTime={story.reviewedAt}>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(story.reviewedAt))}</time></p>{story.publishedAt && <time dateTime={story.publishedAt}>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(story.publishedAt))}</time>}</aside><EditorialBody sections={story.sections} /></div></article><section className="wrap section border-top"><SectionHeading eyebrow="KEEP READING" title={<>More from <em>the beginning.</em></>} /><div className="two-grid">{stories.filter((item) => item.slug !== slug).map((item) => <StoryCard key={item.slug} story={item} />)}</div></section>{cta ? <CallToAction variant="inline" {...cta} /> : null}</>;
}
