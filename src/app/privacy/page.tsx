import { PageHero } from '@/components/page-hero';
import { ContactButton } from '@/components/contact-dialog';
import { ExternalLink } from '@/components/ui/external-link';
import { metadataForPage } from '@/lib/seo';
import { PageStructuredData } from '@/components/structured-data';
import type { ContentSection } from '@/lib/content';

export const metadata = metadataForPage('privacy');

const sections: ContentSection[] = [
  {
    heading: 'Who we are and what this covers.',
    paragraphs: [
      'RootedRibbons is an initiative focused on free practical essentials and community care for mothers and newborns in Nigeria. This policy explains how we handle personal information connected with this website and enquiries sent to us.',
      'The RootedRibbons team is responsible for how information received through our enquiries is used. You can contact us using the button below with questions about this policy or your information.',
    ],
  },
  {
    heading: 'Information we receive.',
    paragraphs: ['You can browse without creating an account. Information associated with a visit or an enquiry may include:'],
    items: [
      'Website access information: hosting services may process your IP address, browser or device information, requested pages, and the date and time of a request to deliver and protect the site.',
      'Enquiry information: your email address, name if supplied, message, and any attachments you choose to send.',
      'Details relevant to an offer of help: for example, your general location, availability, skills, organisation, or the supplies you can contribute.',
    ],
  },
  {
    heading: 'How and why we use information.',
    paragraphs: [
      'We use enquiry information to reply to you, discuss volunteering, supplies or partnerships, follow up on arrangements you have asked about, and keep a relevant record of the conversation. Technical information supports delivery, troubleshooting, and security of the website.',
      'Where applicable under the Nigeria Data Protection Act 2023, our lawful basis is our legitimate interest in responding to enquiries, organising the help people offer, and running a secure website, balanced against your rights. If processing is necessary to meet a legal obligation, that obligation is the basis. Where we ask for your consent for a particular use, you can withdraw it without affecting earlier lawful processing.',
      'Browsing this website does not sign you up for marketing. We do not use personal information for automated decisions or profiling.',
    ],
  },
  {
    heading: 'Cookies and your choices.',
    paragraphs: [
      'RootedRibbons does not use analytics, advertising trackers, or tracking cookies. Fonts and images are served with the website rather than loaded from third-party font or image services.',
      'Choosing Contact opens our email details. Opening the popup or copying the address does not send us a message or submit your information. If you write to us, the message is sent through your chosen email service.',
    ],
  },
  {
    heading: 'Service providers and sharing.',
    paragraphs: [
      'Vercel hosts this website and may process technical access information to serve and protect it. Email is handled by your email provider and the provider of our mailbox. These services process information according to their terms and privacy notices, and their infrastructure may be outside Nigeria.',
      'We use enquiry information for the conversation and arrangements it relates to. If an introduction to a partner would involve sharing your contact details, we will ask you first. Information may also need to be disclosed where required by law.',
      'We do not sell or rent your personal information. Links to other websites take you to services with their own privacy practices.',
    ],
  },
  {
    heading: 'Keeping and protecting information.',
    paragraphs: [
      'Our approach is to keep enquiry correspondence only for as long as it is needed to answer the enquiry, follow through on relevant arrangements, or meet a legal or record-keeping requirement. The appropriate period depends on the purpose of the conversation, any continuing relationship, and applicable obligations. Information should be deleted or anonymised when it is no longer needed.',
      'Technical logs and backup copies are subject to the relevant service provider’s retention settings and processes. You can ask us about the information we hold about you and request deletion.',
      'Use of enquiry information is limited to handling the matters described in this policy. Please share only what is needed for your enquiry, rather than medical records, identification documents, payment details, or unnecessary information about a child.',
    ],
  },
  {
    heading: 'Your privacy rights.',
    paragraphs: ['Subject to applicable law and its exceptions, including the Nigeria Data Protection Act 2023 where it applies, you may have the right to:'],
    items: [
      'Know how your information is used and request access to it.',
      'Ask for inaccurate information to be corrected or for information to be deleted.',
      'Object to processing or ask for its use to be restricted.',
      'Receive a portable copy of information where the right to data portability applies.',
      'Withdraw consent where processing relies on it and complain to the relevant data protection authority.',
    ],
  },
];

export default function Privacy() {
  return <>
    <PageStructuredData page="privacy" />
    <PageHero eyebrow="YOUR INFORMATION. YOUR CHOICE." title="Privacy policy." description="How RootedRibbons handles website visits and enquiries, why we use information, and the choices available to you." variant="plain" />
    <div className="wrap privacy-body">
      <article className="editorial-body privacy-notice" aria-label="Privacy policy details">
        <p className="privacy-updated">Last updated: <time dateTime="2026-10-24">24 October 2026</time></p>
        {sections.map(section => <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map(text => <p key={text}>{text}</p>)}
          {section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
        </section>)}
        <section>
          <h2>Questions, requests, or concerns.</h2>
          <p>Contact us to ask about this policy, exercise a privacy right, or raise a concern. Tell us what you would like us to review and use the email address associated with your enquiry where possible. We may need enough information to confirm that a request concerns your own records before sharing or changing them.</p>
          <p>We will consider your request under the applicable law and explain any limits that affect our response. You can also raise a concern with the <ExternalLink href="https://ndpc.gov.ng/">Nigeria Data Protection Commission</ExternalLink>.</p>
          <ContactButton className="button button-solid privacy-contact">Contact us about privacy</ContactButton>
        </section>
        <section>
          <h2>Changes to this policy.</h2>
          <p>We will update this page when our website or information-handling practices change. The date above identifies the latest revision.</p>
        </section>
      </article>
    </div>
  </>;
}
