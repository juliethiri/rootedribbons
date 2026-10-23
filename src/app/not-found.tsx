import { PageHero } from '@/components/page-hero';

export default function NotFound() {
  return <PageHero eyebrow="404 · A LITTLE OFF THE PATH" title={<>Let’s find<br /><em>our way back.</em></>} description="This page isn’t here. You can return to our home page to explore the RootedRibbons story and the work we’re preparing." action={{ href: '/', label: 'Back to the beginning' }} />;
}
