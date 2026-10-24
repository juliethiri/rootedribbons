import { PageHero } from '@/components/page-hero';
import { ContactButton } from '@/components/contact-dialog';
import { MediaFrame } from '@/components/media-frame';
import { metadataForPage } from '@/lib/seo';
import { PageStructuredData } from '@/components/structured-data';
import { media } from '@/lib/media';

export const metadata = metadataForPage('involved');

const ways = [
  { id: 'volunteer', number: '01', title: 'Lend a hand.', label: 'YOUR TIME & SKILLS', image: media.everydayCare, text: 'Good care takes many hands. Offer your organising skills, help with packing, or share experience supporting new parents. Your local knowledge can help make outreach more thoughtful.', detail: 'Tell us where you are, what you enjoy doing, and when you can help. We’ll explore where your skills fit best.', action: 'Enquire about volunteering' },
  { id: 'partner', number: '02', title: 'Bring care closer.', label: 'YOUR SPACE & CONNECTIONS', image: media.partnerClinic, text: 'A welcoming space can make support easier to reach. Introduce us to a health worker, maternity clinic, faith community, or local organisation that shares our care for families.', detail: 'Tell us about your organisation, your area, and the space or connection you can offer. Let’s find a practical way to work together.', action: 'Discuss a partnership' },
  { id: 'supplies', number: '03', title: 'Help fill a pack.', label: 'PRACTICAL SUPPLIES', image: media.supplies, text: 'A soft sleepsuit. A blanket. Nappies and everyday care essentials. Help source the useful things that bring comfort to a new family.', detail: 'Share the item types, quantities, condition, and your location. We’ll agree suitability and collection with you before you send anything.', action: 'Ask about contributing supplies' },
  { id: 'care-station', number: '04', title: 'Host a care station.', label: 'YOUR LOCAL DONATION HUB', image: media.careStation, text: 'Could you offer a local donation hub? A care station can start with a welcoming collection point for agreed baby essentials from neighbours, workplaces, faith groups, or local organisations.', detail: 'Share your location, the space you can offer, and when someone could receive supplies. We’ll agree suitable items, storage, and collection arrangements together before the hub opens.', action: 'Discuss hosting a care station' },
];

export default function GetInvolved() {
  return <>
    <PageStructuredData page="involved" />
    <PageHero eyebrow="THERE’S ROOM FOR YOU HERE" title={<>It takes<br /><em>a community.</em></>} description="Your time, space, skills, and connections can help build a softer beginning for a new family. Let’s start with a conversation." image={media.volunteering} variant="card" focus="55% 42%" action={{ contact: true, label: 'Contact us to help' }} />
    <section className="wrap section involvement-list border-top">{ways.map((way) => <article id={way.id} key={way.id}>
      <div className="involvement-images"><MediaFrame image={way.image} className="involvement-image" /></div>
      <div>
        <span className="value-number">{way.number}</span><p className="eyebrow">{way.label}</p><h2>{way.title}</h2>
        <div className="prose"><p>{way.text}</p><p>{way.detail}</p><ContactButton className="button button-text">{way.action}</ContactButton></div>
      </div>
    </article>)}</section>
  </>;
}
