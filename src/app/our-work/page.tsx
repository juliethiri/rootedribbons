import { PageHero } from '@/components/page-hero';
import { CarePacks } from '@/components/care-packs';
import { SectionHeading } from '@/components/section-heading';
import { ButtonLink } from '@/components/ui/button';
import { CallToAction } from '@/components/call-to-action';
import { MediaFrame } from '@/components/media-frame';
import { media } from '@/lib/media';
import { metadataForPage } from '@/lib/seo';
import { PageStructuredData } from '@/components/structured-data';

export const metadata = metadataForPage('work');

export default function OurWork() {
  return <>
    <PageStructuredData page="work" />
    <PageHero eyebrow="CARE PACKS · NIGERIA" title={<>Free essentials.<br /><em>A kinder start.</em></>} description="Care packs designed for the first days with a newborn, from baby clothes and blankets to everyday care for mum. Help put the basics within reach for families facing hardship." image={media.workHero} variant="panel" action={{ href: '#care-packs', label: 'Explore the care pack' }} />
    <CarePacks />
    <section id="approach" className="surface"><div className="section wrap pilot-preview">
      <MediaFrame image={media.workApproach} />
      <div><p className="eyebrow">ROOTED IN COMMUNITY</p><h2>Care, closer<br /><em>to home.</em></h2><div className="prose"><p>Care should be easy to find and welcoming to approach. Our community model brings together local knowledge, accessible spaces, and connections with health workers to help put essentials within reach.</p><p>Listening to parents and volunteers helps shape support around everyday family life. A useful introduction, a welcoming space, or practical help with supplies can all make care easier to reach.</p><ButtonLink href="/get-involved#partner" variant="text">Help bring care closer</ButtonLink></div></div>
    </div></section>
    <section id="impact" className="section wrap impact-section">
      <SectionHeading eyebrow="THE VALUES BEHIND THE WORK" title={<>Care with <em>dignity at its heart.</em></>}>Useful essentials matter. So does the way they reach a family. These principles guide our approach to every pack and every connection.</SectionHeading>
      <div className="three-grid impact-grid">
        <article><MediaFrame image={media.workFreeCare} className="impact-photo" /><span className="eyebrow">FREELY GIVEN</span><h3>Free care</h3><p>Essentials for families facing hardship, with no charge for a care pack.</p></article>
        <article><MediaFrame image={media.workThoughtfulCare} className="impact-photo" /><span className="eyebrow">THOUGHTFULLY CHOSEN</span><h3>Chosen with care.</h3><p>Useful everyday essentials, with a mother’s comfort and her baby’s needs remembered together.</p></article>
        <article><MediaFrame image={media.workCommunity} className="impact-photo" /><span className="eyebrow">ROOTED LOCALLY</span><h3>Community first</h3><p>Local knowledge, welcoming spaces, and thoughtful connections close to home.</p></article>
      </div>
    </section>
    <CallToAction variant="split" image={media.workInvitation} eyebrow="SMALL ESSENTIALS. SHARED CARE." title={<>Help fill<br /><em>the next pack.</em></>} note="Contribute an item, share a space, or give a few hours. Practical help moves a pack from a list to a family." primary={{ href: '/get-involved#supplies', label: 'Contribute supplies' }} />
  </>;
}
