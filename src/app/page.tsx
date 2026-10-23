import Image from 'next/image';
import { ToteArtwork } from '@/components/artwork';
import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/section-heading';
import { ProgramCard, StoryCard } from '@/components/content-cards';
import { PilotRoadmap } from '@/components/pilot-roadmap';
import { CallToAction } from '@/components/call-to-action';
import { programs, stories } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Nurturing first steps', 'Free emergency essentials for mothers and newborns in Nigeria. Discover the RootedRibbons pilot and how you can help build a community safety net.', '/');

export default function Home() {
  return <>
    <section className="home-hero wrap"><div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> ROOTED IN COMMUNITY. WRAPPED IN CARE.</p><h1>Their first steps.<br />Our <em>shared</em><br />responsibility.</h1><p className="lead">A new beginning shouldn’t begin without the basics. We’re building an emergency safety net for mothers and newborns in Nigeria — one care pack at a time.</p><div className="hero-actions"><ButtonLink href="/get-involved">Help a family begin</ButtonLink><ButtonLink href="/our-work#care-packs" variant="text" arrow="↓">Inside a care pack</ButtonLink></div><p className="hero-footnote"><span aria-hidden="true">♡</span> Given freely. Received with dignity. Always.</p></div><ToteArtwork priority /></section>
    <div className="principles"><span>For mothers. For newborns. For community.</span><span aria-hidden="true">✳</span><span>Free essentials, without judgement.</span><span aria-hidden="true">✳</span><span>One pack. One baby. A better start.</span></div>
    <section className="home-story wrap section"><div><p className="eyebrow">THE REASON WE’RE HERE</p><Image src="/assets/flower.svg" width={140} height={156} alt="" /><span className="art-note">Every beginning matters.</span></div><div><h2>No parent should have to choose<br />between <em>the essentials.</em></h2><div className="story-columns"><p>A clean nappy. A warm blanket. The things that can feel small — until you don’t have them. For families facing immediate hardship, the first days with a newborn can carry more worry than they should.</p><p>RootedRibbons exists to ease that worry. Our mission is simple: put practical, free essentials into parents’ hands, and help build the community safety net every new family deserves.</p></div><ButtonLink href="/about" variant="text">The story behind RootedRibbons</ButtonLink></div></section>
    <section className="section surface"><div className="wrap"><SectionHeading eyebrow="PRACTICAL CARE. LASTING ROOTS." title={<>A small start. <em>A thoughtful plan.</em></>}>Three connected parts of the safety net we’re building.</SectionHeading><div className="three-grid">{programs.map((program) => <ProgramCard program={program} key={program.slug} />)}</div></div></section>
    <PilotRoadmap />
    <section className="community-strip"><div className="wrap"><div><p className="eyebrow">THERE’S ROOM FOR YOU HERE</p><h2>It takes <em>a community.</em></h2><p>Your time, space, supplies, and connections can help shape a more practical beginning.</p></div><ButtonLink href="/get-involved">Find your way to help</ButtonLink></div></section>
    <section className="section wrap"><SectionHeading eyebrow="FROM THE ROOTS UP" title={<>Notes from <em>the beginning.</em></>}><ButtonLink href="/stories" variant="text">All stories & updates</ButtonLink></SectionHeading><div className="three-grid">{stories.map((story) => <StoryCard story={story} key={story.slug} />)}</div></section>
    <CallToAction />
  </>;
}
