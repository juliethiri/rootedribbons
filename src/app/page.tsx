import Link from 'next/link';
import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/section-heading';
import { StoryCard } from '@/components/content-cards';
import { CallToAction } from '@/components/call-to-action';
import { MediaFrame } from '@/components/media-frame';
import { carePacks, stories } from '@/lib/content';
import { pageMetadata } from '@/lib/site';
import { media } from '@/lib/media';
import { Icon } from '@/components/ui/icon';
import { packIcons } from '@/components/care-packs';

export const metadata = pageMetadata('Nurturing first steps', 'Free emergency essentials for mothers and newborns in Nigeria. Discover the RootedRibbons pilot and how you can help build a community safety net.', '/');

const pathways = [
  { title: 'Give your time', text: 'A practical skill. Local knowledge. A helping hand.', href: '/get-involved#volunteer', image: media.behindTheScenes },
  { title: 'Contribute essentials', text: 'Help us source the small things a new family needs.', href: '/get-involved#supplies', image: media.carePacks },
  { title: 'Build a connection', text: 'Explore a space, a partnership, or an introduction.', href: '/get-involved#partner', image: media.community },
];

export default function Home() {
  return <>
    <section className="hero-stage">
      <MediaFrame image={media.hero} mobileImage={media.heroMobile} className="hero-media" priority />
      <div className="home-hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">FOR MOTHERS. FOR NEWBORNS. FOR COMMUNITY.</p>
          <h1>A little care.<br />A better beginning.</h1>
          <p className="lead">We’re building a safety net for mothers and newborns in Nigeria. Free essentials, freely given. Because no family should begin without the basics.</p>
          <div className="hero-actions"><ButtonLink href="/get-involved">Help a family begin</ButtonLink><ButtonLink href="/our-work#care-packs" variant="text">Explore our work</ButtonLink></div>
        </div>
      </div>
      <div className="hero-context wrap"><span>OUR FIRST CHAPTER</span><p>A Nigeria pilot in preparation.</p><Link href="/our-work#pilot">Meet the pilot</Link></div>
    </section>

    <section className="home-intro wrap section">
      <div><p className="eyebrow">WHY WE’RE HERE</p><h2>The basics shouldn’t<br />be out of reach.</h2></div>
      <div><p>A clean nappy. A warm blanket. The small things that matter most when a new life begins.</p><p>For families facing immediate hardship, we’re preparing practical care packs and a thoughtful, local way to share them.</p><ButtonLink href="/about" variant="text">Get to know RootedRibbons</ButtonLink></div>
    </section>

    <section className="care-feature">
      <MediaFrame image={media.carePacks} caption="A little bag. A softer beginning." />
      <div className="care-feature-copy"><p className="eyebrow">SMALL ESSENTIALS. THOUGHTFUL CARE.</p><h2>More than a bag<br />of baby things.</h2><p>Our blueprint brings together practical support for baby’s first days, with mum remembered too.</p><ul className="care-feature-list">{carePacks.map(pack => <li key={pack.id}><span className="feature-icon"><Icon name={packIcons[pack.id]} /></span><span>{pack.title}</span></li>)}</ul><ButtonLink href="/our-work#care-packs">Inside a care pack</ButtonLink><p className="feature-footnote">Proposed contents. Final supplies and local arrangements are still being prepared.</p></div>
    </section>

    <section className="home-pilot section" id="pilot"><div className="wrap"><div className="home-pilot-intro"><p className="eyebrow">A FOCUSED START. AN HONEST PLAN.</p><h2>Starting small.<br />Building with care.</h2><ButtonLink href="/our-work#pilot" variant="text">How the pilot will work</ButtonLink></div><div className="pilot-facts"><div><span className="eyebrow">OUR PILOT GOAL</span><strong>100–200</strong><p>Mothers we aim to reach in Nigeria. A goal, not an achieved result.</p></div><div><span className="eyebrow">OUR PROMISE</span><strong>Freely given.</strong><p>Care packs are intended for free distribution. Never for resale.</p></div><Link href="/our-work#impact" className="pilot-report-link">See our reporting approach</Link></div></div></section>

    <section className="section wrap home-involvement"><SectionHeading eyebrow="THERE’S ROOM FOR YOU HERE" title="Good things begin with people.">Your time, supplies, and connections can help shape our first chapter.</SectionHeading><div className="three-grid ways-grid">{pathways.map(way => <Link href={way.href} className="way-card" key={way.href}><MediaFrame image={way.image} /><div><h3>{way.title}</h3><p>{way.text}</p></div></Link>)}</div></section>

    <section className="section home-journal"><div className="wrap"><SectionHeading eyebrow="FROM THE ROOTS UP" title="The story is just beginning."><ButtonLink href="/stories" variant="text">All stories & updates</ButtonLink></SectionHeading><div className="three-grid">{stories.map(story => <StoryCard story={story} key={story.slug} />)}</div></div></section>
    <CallToAction />
  </>;
}
