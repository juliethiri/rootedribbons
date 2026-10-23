import { PageHero } from '@/components/page-hero';
import { StoryCard } from '@/components/content-cards';
import { CallToAction } from '@/components/call-to-action';
import { stories } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Stories & updates', 'Planning notes and programme explainers from RootedRibbons. Follow the work as the Nigeria pilot takes shape, with verified field updates to come.', '/stories');

export default function Stories() {
  return <><PageHero eyebrow="FROM THE ROOTS UP" title={<>Every beginning<br /><em>has a story.</em></>} description="Notes on what we’re building, why it matters, and how we’re thinking about care. A place for honest progress as our pilot takes shape." /><section className="wrap stories-section"><div className="editorial-notice"><span className="status-dot" /><p>These are planning notes and programme explainers. Field stories and verified impact updates will follow when there is work to report.</p></div><div className="three-grid">{stories.map((story) => <StoryCard story={story} key={story.slug} />)}</div></section><CallToAction /></>;
}
