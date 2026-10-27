import { PageHero } from '@/components/page-hero';
import { StoryCard } from '@/components/content-cards';
import { CallToAction } from '@/components/call-to-action';
import { stories } from '@/lib/content';
import { media } from '@/lib/media';
import { metadataForPage } from '@/lib/seo';
import { PageStructuredData } from '@/components/structured-data';

export const metadata = metadataForPage('stories');

export default function Stories() {
  return <><PageStructuredData page="stories" /><PageHero eyebrow="FROM THE ROOTS UP" title={<>Every beginning<br /><em>has a story.</em></>} description="Read the evidence behind our work, practical safer-sleep guidance, and how local community spaces bring essentials closer." image={media.storiesHero} variant="split" tone="sand" reverse /><section className="wrap stories-section"><div className="three-grid">{stories.map((story) => <StoryCard story={story} key={story.slug} />)}</div></section><CallToAction variant="split" image={media.storiesInvitation} eyebrow="FROM STORY TO ACTION" title={<>The next story<br /><em>could start with you.</em></>} note="Start with the reasons, then find a way to help that suits you." primary={{ href: '/get-involved', label: 'Get involved' }} /></>;
}
