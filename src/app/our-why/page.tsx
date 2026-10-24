import { PageHero } from '@/components/page-hero';
import { MediaFrame } from '@/components/media-frame';
import { OurWhy } from '@/components/our-why';
import { CallToAction } from '@/components/call-to-action';
import { SectionHeading } from '@/components/section-heading';
import { metadataForPage } from '@/lib/seo';
import { PageStructuredData } from '@/components/structured-data';
import { ExternalLink } from '@/components/ui/external-link';
import { whyPhotos } from '@/lib/media';

export const metadata = metadataForPage('why');

export default function WhyAndMission() {
  return <>
    <PageStructuredData page="why" />
    <PageHero eyebrow="OUR WHY & MISSION" title={<>Every beginning.<br /><em>A circle of care.</em></>} description="A new family should have warmth, everyday essentials, and people to turn to. We believe that care belongs within reach, whatever a family’s circumstances." image={whyPhotos.hero} variant="split" />

    <section id="mission" className="section wrap" aria-label="Our mission and vision">
      <div className="mission-grid">
        <article className="mission-card"><p className="eyebrow">OUR MISSION</p><h2>Put practical care<br />within reach.</h2><p>To put free, useful essentials into the hands of mothers and newborns facing hardship in Nigeria, and help build a community safety net around each new family.</p><p>We begin with the things a family can use: clothing, warmth, everyday care supplies, and clear information, with a mother’s needs remembered alongside her baby’s.</p></article>
        <article className="mission-card"><p className="eyebrow">OUR VISION</p><h2>A beginning with<br />room to thrive.</h2><p>A future where every mother and newborn has the essentials, care, and community support for a safer, healthier beginning.</p><p>Where asking for help is met with dignity. Where families feel supported through the first days, and children grow up within a wider circle of care.</p></article>
      </div>
      <div className="mission-mosaic" aria-label="Family and community care"><MediaFrame image={whyPhotos.mission} /><MediaFrame image={whyPhotos.vision} /></div>
      <ul className="mission-beliefs">
        <li><h3>See the whole family.</h3><p>A newborn’s needs and a mother’s recovery belong together. Supporting a child starts with recognising the people caring for them.</p></li>
        <li><h3>Protect dignity.</h3><p>Care should be freely given and fairly shared, with no family’s story shared without informed permission. A person is never just a statistic.</p></li>
        <li><h3>Build with community.</h3><p>Listen to parents, value local knowledge, and make useful connections. Thoughtful support grows through the people who know a place.</p></li>
      </ul>
    </section>

    <section className="section wrap pregnancy-feature" aria-labelledby="pregnancy-title">
      <MediaFrame image={whyPhotos.pregnancy} />
      <div><p className="eyebrow">BEFORE THE FIRST HELLO</p><h2 id="pregnancy-title">Care begins<br />with mum.</h2><div className="prose"><p>Pregnancy is part of a family’s beginning, too. Alongside the anticipation, there are questions to ask, essentials to gather, and a new rhythm to imagine.</p><p>Our care-pack approach keeps mum in view: useful everyday supplies for her as well as her baby, and a belief that preparing for a new arrival should come with kindness and connection.</p></div></div>
    </section>

    <OurWhy />

    <section id="global-goals" className="section wrap sdg-section" aria-labelledby="sdg-title">
      <SectionHeading eyebrow="LOCAL CARE. SHARED GOALS." title="Connected to a wider goal." id="sdg-title">Our mission aligns with the UN Sustainable Development Goals (SDGs), with maternal and newborn wellbeing at its heart.</SectionHeading>
      <div className="sdg-grid">
        <article className="sdg-goal sdg-goal-primary">
          <p className="eyebrow">GOAL 3</p><h3>Good Health and Well-being</h3>
          <div className="sdg-goal-body"><p>Our focus on practical essentials, care information, and community support aligns with Goal 3, alongside the skilled maternity and newborn services families need.</p>
          <p>Targets 3.1 and 3.2 focus on reducing maternal mortality and ending preventable deaths of newborns and children under five.</p></div>
          <ExternalLink className="source-link" href="https://sdgs.un.org/goals/goal3">Explore Goal 3 at the UN</ExternalLink>
        </article>
        <article className="sdg-goal">
          <p className="eyebrow">GOAL 1</p><h3>No Poverty</h3>
          <div className="sdg-goal-body"><p>Free baby essentials are our practical response to immediate material hardship around a new birth. This connects our mission to Goal 1’s focus on poverty in all its forms.</p></div>
          <ExternalLink className="source-link" href="https://sdgs.un.org/goals/goal1">Explore Goal 1 at the UN</ExternalLink>
        </article>
        <article className="sdg-goal">
          <p className="eyebrow">GOAL 10</p><h3>Reduced Inequalities</h3>
          <div className="sdg-goal-body"><p>A family’s circumstances should not determine whether they can access everyday care essentials. Our aim to make practical support free, welcoming, and fairly shared aligns with Goal 10’s focus on inclusion.</p></div>
          <ExternalLink className="source-link" href="https://sdgs.un.org/goals/goal10">Explore Goal 10 at the UN</ExternalLink>
        </article>
        <article className="sdg-goal">
          <p className="eyebrow">GOAL 17</p><h3>Partnerships for the Goals</h3>
          <div className="sdg-goal-body"><p>We aim to build care through local relationships with families, health workers, volunteers, and suppliers. This reflects Goal 17’s emphasis on effective partnerships.</p></div>
          <ExternalLink className="source-link" href="https://sdgs.un.org/goals/goal17">Explore Goal 17 at the UN</ExternalLink>
        </article>
      </div>
    </section>

    <section id="roots" className="section wrap origin-section" aria-labelledby="roots-title">
      <MediaFrame image={whyPhotos.roots} className="origin-image" />
      <div><p className="eyebrow">THE ROOTS OF THE IDEA</p><h2 id="roots-title">Every movement<br />starts somewhere.</h2><div className="prose">
        <p>RootedRibbons began with a simple belief: no family should have to start without the basics.</p>
        <p>As the catalyst behind this initiative, <ExternalLink href="https://julietedjere.com/">Juliet Edjere</ExternalLink> brings a long-held wish to help children grow up with care and belonging. Becoming a mother in 2025 brought a new perspective on the first days after birth, and on the practical and emotional support mothers and newborns need.</p>
        <p>That experience gave the idea a clearer place to begin: free essentials, care for mum as well as baby, and local connections around families. RootedRibbons is an invitation to turn that belief into shared care, with everyone bringing something useful to the beginning.</p>
      </div></div>
    </section>

    <CallToAction variant="split" image={whyPhotos.closingInvitation} eyebrow="CARE THAT STAYS CLOSE" title={<>Care is something<br /><em>we build together.</em></>} note="Give an hour, a supply, or a local connection. Each one helps a family meet the first days with more support." primary={{ href: '/get-involved', label: 'Find your way to help' }} />
  </>;
}
