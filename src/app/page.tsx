import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/section-heading';
import { StoryCard } from '@/components/content-cards';
import { MediaFrame } from '@/components/media-frame';
import { carePacks, stories } from '@/lib/content';
import { metadataForPage } from '@/lib/seo';
import { PageStructuredData } from '@/components/structured-data';
import { media } from '@/lib/media';
import { Icon } from '@/components/ui/icon';
import { packIcons } from '@/components/care-packs';

export const metadata = metadataForPage('home');

export default function Home() {
  return <>
    <PageStructuredData page="home" />
    <section className="hero-stage">
      <MediaFrame image={media.hero} className="hero-documentary" priority sizes="100vw" />
      <div className="home-hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">ROOTED IN COMMUNITY. WRAPPED IN CARE.</p>
          <h1>A little care.<br />A better beginning.</h1>
          <p className="lead">Help put free baby essentials within reach for mothers and newborns in Nigeria. Because every family deserves warmth, dignity, and the basics for a better start.</p>
          <div className="hero-actions"><ButtonLink href="/get-involved">Help a family begin</ButtonLink><ButtonLink href="/our-work#care-packs" variant="text">Explore our work</ButtonLink></div>
        </div>
      </div>
      <div className="hero-context wrap"><span>CARE BEGINS WITH THE BASICS</span><p>A little bag. A softer beginning.</p></div>
    </section>

    <div className="principles-strip"><ul className="wrap">
      <li>For mothers. For newborns. For community.</li>
      <li>Free essentials, without judgement.</li>
      <li>Practical care. Shared with kindness.</li>
    </ul></div>

    <section id="about" className="home-intro wrap section">
      <div><p className="eyebrow">THE REASON WE’RE HERE</p><p className="intro-note">Every beginning matters.</p><h2>No parent should have to choose between the essentials.</h2></div>
      <div><p>A clean nappy. A warm blanket. The things that can feel small until you don’t have them. For families facing immediate hardship, the first days with a newborn can carry more worry than they should.</p><p>RootedRibbons exists to ease that worry: practical, free essentials for mothers and newborns in Nigeria, with community care around the family. Every beginning deserves warmth, dignity, and someone to turn to.</p><ButtonLink href="/our-why" variant="text" className="why-link">Our why & mission</ButtonLink></div>
      <MediaFrame image={media.homeCloseup} className="home-intro-media" sizes="(min-width: 1000px) 100vw, 100vw" />
    </section>

    <section className="home-care"><div className="care-feature wrap section">
      <MediaFrame image={media.carePacks} />
      <div className="care-feature-copy"><p className="eyebrow">SMALL ESSENTIALS. THOUGHTFUL CARE.</p><h2>More than a bag<br />of baby things.</h2><p>A care pack designed around baby’s first days, with mum remembered too. Warmth, everyday care, and a helping hand, brought together with thought.</p><ul className="care-feature-list">{carePacks.map(pack => <li key={pack.id}><span className="feature-icon"><Icon name={packIcons[pack.id]} /></span><span>{pack.title}</span></li>)}</ul><ButtonLink href="/our-work#care-packs">Inside a care pack</ButtonLink></div>
    </div></section>

    <section className="pilot-surface home-community"><div className="pilot-preview wrap section"><div><p className="eyebrow">CLOSE TO HOME. CLOSE TO HEART.</p><h2>A little support.<br /><em>Room to begin.</em></h2><div className="prose"><p>The first days with a newborn should have room for tenderness. Help us bring practical essentials closer to families in Nigeria through local connections and community care.</p></div></div><MediaFrame image={media.community} /></div></section>

    <section className="section wrap pregnancy-feature home-involvement"><MediaFrame image={media.familyBeginning} /><div><p className="eyebrow">THERE’S ROOM FOR YOU HERE</p><h2>It takes a community.</h2><div className="prose"><p>Lend a hand with packing. Contribute baby essentials. Introduce a welcoming local space. Your time, supplies, and connections can help a family begin with a little more support.</p><ButtonLink href="/get-involved">Find your way to help</ButtonLink></div></div></section>

    <section className="section home-journal"><div className="wrap"><SectionHeading eyebrow="FROM THE ROOTS UP" title="The thinking behind the care."><ButtonLink href="/stories" variant="text">All stories & updates</ButtonLink></SectionHeading><div className="three-grid">{stories.map(story => <StoryCard story={story} key={story.slug} />)}</div></div></section>
  </>;
}
