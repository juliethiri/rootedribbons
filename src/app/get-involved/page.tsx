import { PageHero } from '@/components/page-hero';
import { ButtonLink } from '@/components/ui/button';
import { StarterCalculator } from '@/components/starter-calculator';
import { CallToAction } from '@/components/call-to-action';
import { pageMetadata } from '@/lib/site';
import { media } from '@/lib/media';

export const metadata = pageMetadata('Get involved', 'Explore volunteering, community partnerships, care-station hosting, and supply enquiries with RootedRibbons. Financial donations are not currently open.', '/get-involved');

const ways = [
  { id: 'volunteer', number: '01', title: 'Lend a hand.', label: 'YOUR TIME & SKILLS', text: 'Have time, organising skills, or local knowledge to offer? Help us think through packing, outreach, and practical support for the pilot.', detail: 'Tell us your area, relevant skills, and availability. Roles and distribution arrangements are still being developed.', action: 'Enquire about volunteering' },
  { id: 'partner', number: '02', title: 'Bring care closer.', label: 'YOUR SPACE & CONNECTIONS', text: 'Know a hospital, maternity clinic, midwife, faith space, or community hall? A useful introduction or suitable space could help us find our roots.', detail: 'We’re exploring local partnerships, not announcing confirmed care-station locations. Let’s discuss suitability before making arrangements.', action: 'Discuss a partnership' },
  { id: 'supplies', number: '03', title: 'Help fill a pack.', label: 'PRACTICAL SUPPLIES', text: 'New baby clothes, blankets, nappies, and care essentials are part of our blueprint. If you can source suitable items, we would love to hear what you have in mind.', detail: 'Contact us first to agree on item suitability, quantities, and collection. Please don’t send supplies to an unconfirmed location.', action: 'Ask about contributing supplies' },
];

export default function GetInvolved() {
  return <>
    <PageHero eyebrow="THERE’S ROOM FOR YOU HERE" title={<>It takes<br /><em>a community.</em></>} description="Your time, space, skills, and connections can help build a softer beginning for a new family. Let’s start with a conversation." image={media.community} action={{ href: '/contact', label: 'Contact us to help' }} />
    <section className="wrap section involvement-list border-top">{ways.map((way) => <article id={way.id} key={way.id}><div><span className="value-number">{way.number}</span><p className="eyebrow">{way.label}</p><h2>{way.title}</h2></div><div className="prose"><p>{way.text}</p><p>{way.detail}</p><ButtonLink href="/contact" variant="text">{way.action}</ButtonLink></div></article>)}</section>
    <section className="calculator-section"><div className="wrap calculator-layout"><div><p className="eyebrow">A PRACTICAL PLANNING TOOL</p><h2>The cost of<br /><em>small essentials.</em></h2><p>For people interested in sourcing supplies, our recorded F&F quote offers a starting point. Explore how the quoted cost scales.</p><p>We are not accepting financial donations yet. There is no checkout, payment collection, or active sponsorship programme.</p><ButtonLink href="/our-work#budget" variant="text">Read the supplier budget</ButtonLink></div><StarterCalculator /></div></section>
    <section className="wrap section split-section"><div><p className="eyebrow">NOT QUITE YET</p><h2>Growing with<br /><em>intention.</em></h2></div><div className="prose"><p>Local-area applications and mother-and-child sponsorship are part of the longer-term plan, after the pilot demonstrates a workable approach. They are not open yet.</p><p>For now, practical conversations are the best place to begin. Our contact page lets you reveal and copy our email address or open your own email app.</p><ButtonLink href="/contact">Start a conversation</ButtonLink></div></section>
    <CallToAction />
  </>;
}
