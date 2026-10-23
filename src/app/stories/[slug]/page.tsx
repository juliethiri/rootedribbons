import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page-hero';
import { ContentArtwork } from '@/components/artwork';
import { EditorialBody } from '@/components/editorial-body';
import { StoryCard } from '@/components/content-cards';
import { SectionHeading } from '@/components/section-heading';
import { ButtonLink } from '@/components/ui/button';
import { CallToAction } from '@/components/call-to-action';
import { getStory, stories } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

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
  return <><div className="wrap breadcrumb"><ButtonLink href="/stories" variant="text" arrow="←">All stories & updates</ButtonLink></div><article><PageHero eyebrow={`${story.category} · ${story.readTime}`} title={story.title} description={story.excerpt} aside={<ContentArtwork illustration={story.illustration} tone={story.tone} image={story.image} />} /><div className="wrap article-layout"><aside><p className="eyebrow">ROOTEDRIBBONS JOURNAL</p><p>{story.category}</p><p>{story.readTime}</p>{story.publishedAt && <time dateTime={story.publishedAt}>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(story.publishedAt))}</time>}<p>From the pilot planning stage.<br />Not a beneficiary case study.</p></aside><EditorialBody sections={story.sections} /></div></article><section className="wrap section border-top"><SectionHeading eyebrow="KEEP READING" title={<>More from <em>the beginning.</em></>} /><div className="two-grid">{stories.filter((item) => item.slug !== slug).map((item) => <StoryCard key={item.slug} story={item} />)}</div></section><CallToAction /></>;
}
