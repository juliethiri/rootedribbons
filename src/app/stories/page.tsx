import { PageHero } from '@/components/page-hero';
import { StoryCard } from '@/components/content-cards';
import { CallToAction } from '@/components/call-to-action';
import { stories } from '@/lib/content';
import { media } from '@/lib/media';
import { metadataForPage } from '@/lib/seo';
import { PageStructuredData } from '@/components/structured-data';

export const metadata = metadataForPage('stories');

export default function Stories() {
  return <><PageStructuredData page="stories" /><PageHero eyebrow="FROM THE ROOTS UP" title={<>Every beginning<br /><em>has a story.</em></>} description="Understand the evidence behind our purpose, explore safer-sleep guidance, and learn how local care stations can connect practical help." image={media.storiesHero} variant="split" tone="sand" reverse /><section className="wrap stories-section"><div className="three-grid">{stories.map((story) => <StoryCard story={story} key={story.slug} />)}</div></section><CallToAction variant="split" image={media.storiesInvitation} eyebrow="FROM STORY TO ACTION" title={<>The next story<br /><em>could start with you.</em></>} note="Explore the reasons behind the care, then choose a practical way to take part." primary={{ href: '/get-involved', label: 'Get involved' }} /></>;
}
