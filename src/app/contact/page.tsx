import { PageHero } from '@/components/page-hero';
import { EmailReveal } from '@/components/email-reveal';
import { ButtonLink } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Contact', 'Get in touch with RootedRibbons about volunteering, supplies, community partnerships, or the Nigeria pilot.', '/contact');

export default function Contact() {
  return <>
    <PageHero eyebrow="GOOD THINGS BEGIN WITH A CONVERSATION" title={<>Let’s make<br /><em>a beginning.</em></>} description="A useful connection. A little time. The right supplies. Tell us how you’d like to be part of the RootedRibbons community." />
    <section className="wrap section contact-layout">
      <div className="contact-panel">
        <p className="eyebrow">WRITE TO ROOTEDRIBBONS</p>
        <h2>A note from you.<br /><em>A place to start.</em></h2>
        <p>Reveal our public email address, then copy it or open your email app. Your message is sent through your own email service, not through this website.</p>
        <EmailReveal />
        <p className="contact-small">The address is revealed after a click to reduce casual email scraping. This is not a security or spam-prevention guarantee.</p>
      </div>
      <div className="contact-guidance">
        <h3>What would you like to discuss?</h3>
        <ul>
          <li><strong>Volunteering:</strong> your location, skills, and availability.</li>
          <li><strong>Partnerships or hosting:</strong> your organisation, area, and the space or connection you have in mind.</li>
          <li><strong>Supplies:</strong> item types, quantities, and where they are available.</li>
        </ul>
        <div className="editorial-notice"><p>We’re not accepting financial donations yet. Please don’t send payment details, hospital IDs, or medical information.</p></div>
        <details>
          <summary>Looking for a care pack? <Icon name="plus" /></summary>
          <div className="faq-body">
            <p>We’re preparing the pilot. No collection locations or dates are confirmed yet. Distribution information will be published here and shared with local partners once arrangements are ready.</p>
            <p>This website is not an emergency or medical service. For urgent health needs, contact a qualified health worker or your nearest health facility.</p>
          </div>
        </details>
        <ButtonLink href="/our-work#pilot" variant="text">Read about the pilot</ButtonLink>
      </div>
    </section>
  </>;
}
