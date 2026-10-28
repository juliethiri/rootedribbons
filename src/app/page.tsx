import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/section-heading';
import { StoryCard } from '@/components/content-cards';
import { MediaFrame } from '@/components/media-frame';
import { stories } from '@/lib/content';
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
          <p className="eyebrow">FOR MOTHERS AND NEWBORNS ACROSS THE COUNTRY</p>
          <h1>A little care.<br />A better beginning.</h1>
          <p className="lead">We bring maternal and baby essentials within reach for families. Because every family deserves warmth, dignity, and the basics for a better start.</p>
          <div className="hero-actions"><ButtonLink href="/get-involved">Support a new mother</ButtonLink><ButtonLink href="/our-work#essentials" variant="text">Explore what we do</ButtonLink></div>
        </div>
      </div>
    </section>

    <div className="principles-strip"><ul className="wrap">
      <li>For mothers. For newborns. For community.</li>
      <li>A gift, without judgement.</li>
      <li>Essentials. Shared with kindness.</li>
    </ul></div>

    <section id="about" className="home-intro wrap section">
      <div><p className="eyebrow">CARE BEGINS WITH THE BASICS</p><p className="intro-note">Every beginning matters.</p><h2>No parent should have to choose between the essentials.</h2></div>
      <div><p>A clean nappy. Maternity pads. Something comfortable for a baby to wear. The things that can feel small until you don’t have them. For many families, the first weeks with a newborn can carry worry.</p><p>RootedRibbons exists to ease that worry. We gift everyday essentials and offer clear information to mothers and families across the country, working with community groups to bring that support closer to home. And we keep a mother’s needs alongside her baby’s, because both matter.</p><p className="intro-note">Our vision is a Nigeria where mothers and newborns begin life with dignity, essentials within reach, and people to turn to.</p><ButtonLink href="/our-why" variant="text" className="why-link">Our why & mission</ButtonLink></div>
      <MediaFrame image={media.homeCloseup} className="home-intro-media" sizes="(min-width: 1000px) 100vw, 100vw" />
    </section>

    <section className="home-care"><div className="care-feature wrap section">
      <MediaFrame image={media.carePacks} />
      <div className="care-feature-copy"><p className="eyebrow">SMALL ESSENTIALS. THOUGHTFUL CARE.</p><h2>Care for mum.<br />Care for baby.</h2><ul className="care-feature-list care-feature-list-detailed"><li><span className="feature-icon"><Icon name={packIcons.maternal} /></span><div><p className="care-feature-label">Maternal care</p><p>For the mother, whose recovery can get lost in the visits and excitement around a new baby. Survival, dignity, and recovery belong together, and she should feel seen as a person, not just someone who gave birth.</p></div></li><li><span className="feature-icon"><Icon name={packIcons.sanitation} /></span><div><p className="care-feature-label">Baby care</p><p>For the baby, the essentials keep them warm, support hygiene and comfort, and ease a mother’s worry when everyday essentials run short.</p></div></li></ul><ButtonLink href="/our-work#essentials">Explore the essentials</ButtonLink></div>
    </div></section>

    <section className="pilot-surface home-community"><div className="pilot-preview wrap section"><div><p className="eyebrow">FAMILIAR SPACES. CLOSE TO HOME.</p><h2>Practical support.<br /><em>A warm welcome.</em></h2><div className="prose"><p>The first days with a newborn are busy enough without worrying where the basics will come from. We share essentials at clinics, churches, mosques, and community spaces across the country, so families can receive them in places they already know.</p></div></div><MediaFrame image={media.community} /></div></section>

    <section className="section wrap pregnancy-feature home-involvement"><MediaFrame image={media.familyBeginning} /><div><p className="eyebrow">THERE’S ROOM FOR YOU HERE</p><h2>It takes a community.</h2><div className="prose"><p>Lend a hand. Contribute essentials. Introduce a welcoming local space. Your time, essentials, and local contacts can help a family begin with the basics close by.</p><ButtonLink href="/get-involved">Find your way to help</ButtonLink></div></div></section>

    <section className="section home-journal"><div className="wrap"><SectionHeading eyebrow="FROM THE ROOTS UP" title="What we are reading and learning."><ButtonLink href="/stories" variant="text">All stories & updates</ButtonLink></SectionHeading><div className="three-grid">{stories.map(story => <StoryCard story={story} key={story.slug} />)}</div></div></section>
  </>;
}
