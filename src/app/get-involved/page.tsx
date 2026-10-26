import { PageHero } from '@/components/page-hero';
import { ContactButton } from '@/components/contact-dialog';
import { MediaFrame } from '@/components/media-frame';
import { metadataForPage } from '@/lib/seo';
import { PageStructuredData } from '@/components/structured-data';
import { media } from '@/lib/media';

export const metadata = metadataForPage('involved');

const ways = [
  { id: 'volunteer', number: '01', title: 'Lend a hand.', label: 'YOUR TIME & SKILLS', image: media.everydayCare, text: 'Good care takes many hands. Offer your organising skills, help with packing, or share experience supporting new parents. Your local knowledge can help make outreach more thoughtful.', detail: 'Tell us where you are, what you enjoy doing, and when you can help. We’ll explore where your skills fit best.', action: 'Enquire about volunteering' },
  { id: 'partner', number: '02', title: 'Bring care closer.', label: 'YOUR KNOWLEDGE & CONNECTIONS', image: media.partnerClinic, text: 'A welcoming space can make support easier to reach. Introduce us to a health worker, maternity clinic, faith community, or local organisation that shares our care for families.', detail: 'Tell us about your work and community, or the introduction you can make. Health workers can also help us check that care information fits local use.', action: 'Discuss a partnership' },
  { id: 'supplies', number: '03', title: 'Share the essentials.', label: 'PRACTICAL SUPPLIES', image: media.supplies, text: 'Maternal and baby essentials can ease the pressure of the first days. Help us find useful items in the sizes families need.', detail: 'Tell us what you have, how much, its condition, and where you are. Hygiene items need to be sealed and in date, and everything should be clean and in good condition. We’ll confirm what is useful and how to collect it before you send anything.', action: 'Ask about contributing supplies' },
  { id: 'host-pop-up', number: '04', title: 'Host a pop-up.', label: 'A FAMILIAR COMMUNITY SPACE', image: media.careStation, text: 'Would your clinic, church, mosque, or community organisation host a session? You would offer a welcoming space where mothers and families can collect supplies and ask questions.', detail: 'Tell us where you are, who can help locally, and how families would get to you. We can then talk through a date, access, and what the session would need.', action: 'Discuss hosting a pop-up' },
];

export default function GetInvolved() {
  return <>
    <PageStructuredData page="involved" />
    <PageHero eyebrow="THERE’S ROOM FOR YOU HERE" title={<>It takes<br /><em>a community.</em></>} description="Your time, space, skills, and local contacts can help a family begin with the basics close by." image={media.volunteering} variant="card" focus="55% 42%" action={{ contact: true, label: 'Contact us to help' }} />
    <section className="wrap section involvement-list border-top">{ways.map((way) => <article id={way.id} key={way.id}>
      <div className="involvement-images"><MediaFrame image={way.image} className="involvement-image" /></div>
      <div>
        <span className="value-number">{way.number}</span><p className="eyebrow">{way.label}</p><h2>{way.title}</h2>
        <div className="prose"><p>{way.text}</p><p>{way.detail}</p><ContactButton className="button button-text">{way.action}</ContactButton></div>
      </div>
    </article>)}</section>
  </>;
}
