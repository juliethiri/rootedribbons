import { PageHero } from '@/components/page-hero';
import { ContactButton } from '@/components/contact-dialog';
import { MediaFrame } from '@/components/media-frame';
import { SectionHeading } from '@/components/section-heading';
import { metadataForPage } from '@/lib/seo';
import { PageStructuredData } from '@/components/structured-data';
import { media } from '@/lib/media';

export const metadata = metadataForPage('involved');

const ways = [
  { id: 'volunteer', number: '01', title: 'Volunteer.', label: 'YOUR TIME & SKILLS', image: media.everydayCare, text: 'Good care takes many hands. Offer your organising skills, help with packing, or share experience supporting new parents. Your local knowledge can help make outreach more thoughtful.', detail: 'Tell us where you are, what you enjoy doing, and when you can help. We’ll explore where your skills fit best.', action: 'Enquire about volunteering' },
  { id: 'partner', number: '02', title: 'Partner with us.', label: 'ORGANISATIONS & CLINICS', image: media.partnerClinic, text: 'Does your clinic, organisation, or community group support mothers and babies? Let’s explore how we can work together to bring care closer to families.', detail: 'Tell us about your organisation, the community you work with, and how you would like to collaborate. Health workers can also help us check that care information fits local use.', action: 'Discuss a partnership' },
  { id: 'supplies', number: '03', title: 'Donate essentials.', label: 'MATERNAL & BABY ESSENTIALS', image: media.supplies, text: 'Baby clothes, singlets, and towels are among the everyday essentials families can pass on to another family.', detail: 'If you would like to talk about supporting families with maternal or baby essentials, tell us what you have in mind and where you are.', action: 'Discuss contributing essentials' },
  { id: 'host-pop-up', number: '04', title: 'Help in your city.', label: 'LOCAL COMMUNITY SUPPORT', image: media.careStation, text: 'Know families, community spaces, or people who could help in your city? You can help us explore how to share maternal and baby essentials closer to home.', detail: 'Tell us where you are and what you know about your community. Together, we can discuss local contacts, a welcoming space, and what a community session or other way of sharing essentials might need.', action: 'Suggest a local place' },
];

export default function GetInvolved() {
  return <>
    <PageStructuredData page="involved" />
    <PageHero eyebrow="THERE’S ROOM FOR YOU HERE" title={<>It takes<br /><em>a community.</em></>} description="Your time, space, skills, and local contacts can help a family begin with the basics close by." image={media.volunteering} variant="card" focus="55% 42%" action={{ contact: true, label: 'Lend a hand' }} />
    <section className="wrap section involvement-list border-top">{ways.map((way) => <article id={way.id} key={way.id}>
      <div className="involvement-images"><MediaFrame image={way.image} className="involvement-image" /></div>
      <div>
        <span className="value-number">{way.number}</span><p className="eyebrow">{way.label}</p><h2>{way.title}</h2>
        <div className="prose"><p>{way.text}</p><p>{way.detail}</p><ContactButton className="button button-text">{way.action}</ContactButton></div>
      </div>
    </article>)}</section>
    <section id="impact" className="section wrap impact-section border-top">
      <SectionHeading eyebrow="HOW YOUR HELP IS GIVEN" title={<>Care with <em>dignity at its heart.</em></>}>The essentials matter. So does the way a family receives them.</SectionHeading>
      <div className="three-grid impact-grid">
        <article><MediaFrame image={media.workFreeCare} className="impact-photo" /><span className="eyebrow">A GIFT</span><h3>With respect.</h3><p>Maternal and baby essentials for families across the country, made possible by supporters.</p></article>
        <article><MediaFrame image={media.workThoughtfulCare} className="impact-photo" /><span className="eyebrow">THOUGHTFULLY CHOSEN</span><h3>Chosen with care.</h3><p>Everyday essentials for a mother’s comfort and her baby’s needs.</p></article>
        <article><MediaFrame image={media.workCommunity} className="impact-photo" /><span className="eyebrow">ROOTED LOCALLY</span><h3>Community first</h3><p>Local community, familiar rooms, and essentials close to home.</p></article>
      </div>
    </section>
  </>;
}
