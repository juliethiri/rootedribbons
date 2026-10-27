import { PageHero } from '@/components/page-hero';
import { CarePacks } from '@/components/care-packs';
import { SectionHeading } from '@/components/section-heading';
import { ButtonLink } from '@/components/ui/button';
import { ContactButton } from '@/components/contact-dialog';
import { CallToAction } from '@/components/call-to-action';
import { MediaFrame } from '@/components/media-frame';
import { media, whyPhotos } from '@/lib/media';
import { metadataForPage } from '@/lib/seo';
import { PageStructuredData } from '@/components/structured-data';

export const metadata = metadataForPage('work');

export default function OurWork() {
  return <>
    <PageStructuredData page="work" />
    <PageHero eyebrow="CARE PACKS & COMMUNITY CARE" title={<>Everyday essentials.<br /><em>A kinder start.</em></>} description="We gift maternal and baby care packs and share clear information with families in familiar community spaces. Help put the basics within reach." image={media.workHero} variant="panel" action={{ href: '#essentials', label: 'Explore the essentials' }} />
    <CarePacks />
    <section id="approach" className="surface"><div className="section wrap pilot-preview">
      <MediaFrame image={media.workApproach} />
      <div><p className="eyebrow">ROOTED IN COMMUNITY</p><h2>Care, closer<br /><em>to home.</em></h2><div className="prose"><p>Care should be easy to find and welcoming to approach. Our community model brings together local knowledge, accessible spaces, and connections with health workers to help put essentials within reach.</p><p>Listening to parents and volunteers helps shape support around everyday family life. A useful introduction, a welcoming space, or help with essentials can all make care easier to reach.</p><ButtonLink href="/get-involved#host-pop-up" variant="text">Help bring care closer</ButtonLink></div></div>
    </div></section>
    <section className="section wrap pregnancy-feature pregnancy-feature-reverse" aria-labelledby="pregnancy-title">
      <MediaFrame image={whyPhotos.pregnancy} />
      <div><p className="eyebrow">BEFORE THE FIRST HELLO</p><h2 id="pregnancy-title">Care begins<br />with mum.</h2><div className="prose"><p>Pregnancy is part of a family’s beginning, too. There are appointments to keep, a bag to pack for the birth, and the first weeks at home to picture.</p><p>Mum matters before the baby arrives, too. We include everyday essentials for her, not just the baby, because preparing for a new arrival should not leave her needs out.</p></div></div>
    </section>
    <section id="places" className="section wrap places-section">
      <SectionHeading eyebrow="WHERE WE WORK" title={<>Places families<br /><em>already know.</em></>}>Essentials reach families through familiar local settings, chosen with the people who know each community.</SectionHeading>
      <div className="three-grid places-grid">
        <article><p className="eyebrow">HEALTH SETTINGS</p><h3>Clinics and hospitals.</h3><p>Primary healthcare centres, immunisation clinics, general hospitals, maternity homes, and midwife-led clinics.</p></article>
        <article><p className="eyebrow">FAITH &amp; COMMUNITY</p><h3>Faith and community halls.</h3><p>Churches, mosques, town halls, town union halls, women’s cooperative halls, and market association halls.</p></article>
        <article><p className="eyebrow">FAMILY &amp; LEARNING</p><h3>Schools and learning centres.</h3><p>Schools, creches, nurseries, skill acquisition centres, and women’s development centres.</p></article>
      </div>
      <div className="places-close"><ContactButton className="button button-text">Discuss helping locally</ContactButton></div>
    </section>
    <CallToAction variant="split" image={media.workInvitation} eyebrow="SMALL ESSENTIALS. SHARED CARE." title={<>Put the basics<br /><em>within reach.</em></>} note="Lend a hand, introduce us to a local community, or contribute essentials. Every session needs essentials sorted and families welcomed." primary={{ href: '/get-involved', label: 'Lend a hand' }} />
  </>;
}
