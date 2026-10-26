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
    <PageHero eyebrow="OUR WHY & MISSION" title={<>Every beginning.<br /><em>A circle of care.</em></>} description="A new family should have warmth, everyday essentials, and people to turn to. We want those things to be within reach." image={whyPhotos.hero} variant="split" />

    <section id="mission" className="section wrap" aria-label="Our mission and vision">
      <div className="mission-grid">
        <article className="mission-card"><p className="eyebrow">OUR MISSION</p><h2>Put practical care<br />within reach.</h2><p>We hand mothers and families maternal and baby essentials, practical information, and a community safety net around each new family.</p><p>That means maternal and baby essentials at locally hosted pop-ups, shaped around a mother’s needs, remembered alongside her baby’s.</p></article>
        <article className="mission-card"><p className="eyebrow">OUR VISION</p><h2>A beginning with<br />the basics in place.</h2><p>We want a Nigeria where mothers and newborns can begin life together with dignity, essentials within reach, and people to turn to.</p><p>We also work towards reducing preventable maternal and newborn deaths, alongside the health services and skilled care families need.</p></article>
      </div>
      <div className="mission-mosaic" aria-label="Family and community care"><MediaFrame image={whyPhotos.mission} /><MediaFrame image={whyPhotos.vision} /></div>
      <ul className="mission-beliefs">
        <li><h3>See the whole family.</h3><p>A newborn’s needs and a mother’s recovery belong together. Supporting a child starts with recognising the people caring for them.</p></li>
        <li><h3>Protect dignity.</h3><p>Care should be given with dignity. No family’s story is shared without permission, and no one is reduced to a statistic.</p></li>
        <li><h3>Build with community.</h3><p>Ask parents what helps, work with people who know the area, and connect families to local services. The people closest to a place often know what will work.</p></li>
      </ul>
    </section>

    <section className="section wrap pregnancy-feature" aria-labelledby="pregnancy-title">
      <MediaFrame image={whyPhotos.pregnancy} />
      <div><p className="eyebrow">BEFORE THE FIRST HELLO</p><h2 id="pregnancy-title">Care begins<br />with mum.</h2><div className="prose"><p>Pregnancy is part of a family’s beginning, too. There are appointments to keep, a bag to pack for the birth, and the first weeks at home to picture.</p><p>Mum matters before the baby arrives, too. We include everyday supplies for her, not just the baby, because preparing for a new arrival should not leave her needs out.</p></div></div>
    </section>

    <OurWhy />

    <section id="global-goals" className="section wrap sdg-section" aria-labelledby="sdg-title">
      <SectionHeading eyebrow="LOCAL CARE. SHARED GOALS." title="Connected to a wider goal." id="sdg-title">Our mission connects to the UN Sustainable Development Goals (SDGs), with mothers and newborns at the centre.</SectionHeading>
      <div className="sdg-grid">
        <article className="sdg-goal sdg-goal-primary">
          <p className="eyebrow">GOAL 3</p><h3>Good Health and Well-being</h3>
          <div className="sdg-goal-body"><p>Practical essentials and clear information sit alongside the skilled care families need, connecting us to Goal 3’s targets on maternal and newborn deaths.</p></div>
          <ExternalLink className="source-link" href="https://sdgs.un.org/goals/goal3">Explore Goal 3 at the UN</ExternalLink>
        </article>
        <article className="sdg-goal">
          <p className="eyebrow">GOAL 1</p><h3>No Poverty</h3>
          <div className="sdg-goal-body"><p>Maternal and baby essentials are our practical contribution around a new birth, connecting our mission to Goal 1’s focus on poverty.</p></div>
          <ExternalLink className="source-link" href="https://sdgs.un.org/goals/goal1">Explore Goal 1 at the UN</ExternalLink>
        </article>
        <article className="sdg-goal">
          <p className="eyebrow">GOAL 10</p><h3>Reduced Inequalities</h3>
          <div className="sdg-goal-body"><p>Everyday essentials should not depend on a family’s circumstances. We welcome families without judgement, which connects us to Goal 10.</p></div>
          <ExternalLink className="source-link" href="https://sdgs.un.org/goals/goal10">Explore Goal 10 at the UN</ExternalLink>
        </article>
        <article className="sdg-goal">
          <p className="eyebrow">GOAL 17</p><h3>Partnerships for the Goals</h3>
          <div className="sdg-goal-body"><p>We build care through local relationships with families, health workers, volunteers, and suppliers, reflecting Goal 17’s emphasis on partnership.</p></div>
          <ExternalLink className="source-link" href="https://sdgs.un.org/goals/goal17">Explore Goal 17 at the UN</ExternalLink>
        </article>
      </div>
    </section>

    <section id="roots" className="section wrap origin-section" aria-labelledby="roots-title">
      <MediaFrame image={whyPhotos.roots} className="origin-image" />
      <div><p className="eyebrow">THE ROOTS OF THE IDEA</p><h2 id="roots-title">It started with<br />a question.</h2><div className="prose">
        <p>RootedRibbons began with a simple belief: no family should have to start without the basics.</p>
        <p>RootedRibbons began with <ExternalLink href="https://julietedjere.com/">Juliet Edjere</ExternalLink>’s long-held wish to help children grow up with care and belonging. Becoming a mother brought a new perspective on the weeks and months after birth, and on the practical and emotional support mothers and newborns need.</p>
        <p>This sparked a simple question: how could that kind of help reach more families? That question led to RootedRibbons. RootedRibbons is an invitation to turn that belief into shared care for mum as well as baby, with everyone bringing something useful to the beginning.</p>
      </div></div>
    </section>

    <CallToAction variant="split" image={whyPhotos.closingInvitation} eyebrow="CARE THAT STAYS CLOSE" title={<>Care is something<br /><em>we build together.</em></>} note="Give an hour, a supply, or a local connection. Each one makes the first days a little easier for a family." primary={{ href: '/get-involved', label: 'Find your way to help' }} />
  </>;
}
