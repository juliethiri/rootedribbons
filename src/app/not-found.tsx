import { PageHero } from '@/components/page-hero';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page could not be found. Explore RootedRibbons practical essentials, our mission, and ways to support mothers and newborns in Nigeria.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <PageHero eyebrow="404 · A LITTLE OFF THE PATH" title={<>Let’s find<br /><em>our way back.</em></>} description="This page isn’t here. Return to our home page to explore the RootedRibbons story and find your way to help." variant="plain" action={{ href: '/', label: 'Back to the beginning' }} />;
}
