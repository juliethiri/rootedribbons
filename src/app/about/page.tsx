import { PageHero } from '@/components/page-hero';
import { SectionHeading } from '@/components/section-heading';
import { CallToAction } from '@/components/call-to-action';
import { ButtonLink } from '@/components/ui/button';
import { MediaFrame } from '@/components/media-frame';
import { pageMetadata } from '@/lib/site';
import { media } from '@/lib/media';

export const metadata = pageMetadata('About us', 'Why RootedRibbons is building a practical community safety net for mothers and newborns in Nigeria. Our mission, values, and pilot-stage plans.', '/about');

export default function About() {
  return <>
    <PageHero eyebrow="THE REASON WE’RE HERE" title={<>Rooted in community.<br /><em>Wrapped in care.</em></>} description="Every family deserves a softer beginning. We’re here for the moments when practical support can ease the weight of a new parent’s day." image={media.community} />
    <section className="wrap section split-section border-top"><div><p className="eyebrow">OUR WHY</p><h2>Small things.<br /><em>Deeply felt.</em></h2></div><div className="prose"><p>A clean nappy. A warm blanket. A few essentials for mum. These are ordinary things, but when a family is facing immediate hardship, their absence can fill the first days with worry.</p><p>RootedRibbons is being built as an emergency safety net: a way for parents in immediate need to access essentials for free, through a community that shows up with practical care.</p><p>We believe support should feel useful and respectful. A family receiving a pack is a family in our community — not a statistic or a story to be borrowed.</p></div></section>
    <section className="section surface"><div className="wrap"><SectionHeading eyebrow="WHAT GUIDES US" title={<>Care with <em>intention.</em></>} /><div className="three-grid values-grid">
      <article><span className="value-number">01</span><h3>A practical mission.</h3><p>Ensure an emergency safety net exists where parents in immediate need can access essential items for free.</p></article>
      <article><span className="value-number">02</span><h3>A long-term vision.</h3><p>Build an immediate, practical safety net that contributes to reducing maternal and newborn mortality. This is our vision, not an outcome already measured.</p></article>
      <article><span className="value-number">03</span><h3>Dignity, always.</h3><p>Free distribution. No resale. Thoughtful communication, fair access, and honest reporting about the work we have actually done.</p></article>
    </div></div></section>
    <section className="about-chapter wrap section"><MediaFrame image={media.behindTheScenes} caption="Our first chapter is still being written." /><div><p className="eyebrow">START SMALL. LEARN WELL.</p><h2>Building the roots<br /><em>before we grow.</em></h2><div className="prose"><p>Our Nigeria pilot has a goal of reaching 100–200 mothers. Supplies, distribution arrangements, and local relationships are still being prepared. This is a goal, not a result already achieved.</p><p>From month six, once the pilot demonstrates a workable model, we plan to pursue registration with Nigeria’s Corporate Affairs Commission and develop a five-year foundation for continuity. RootedRibbons is not currently CAC-registered.</p><ButtonLink href="/our-work" variant="text">Explore the pilot plan</ButtonLink></div></div></section>
    <CallToAction />
  </>;
}
