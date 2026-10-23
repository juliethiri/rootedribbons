import { PageHero } from '@/components/page-hero';
import { EditorialBody } from '@/components/editorial-body';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Privacy & your information', 'How the RootedRibbons website handles your information, email contact, local calculator, and future care-station records.', '/privacy');

export default function Privacy() {
  return <><PageHero eyebrow="PRIVACY & YOUR INFORMATION" title={<>Your information.<br /><em>Your choice.</em></>} description="A straightforward explanation of how this website works and what happens when you contact us." /><div className="wrap privacy-body"><EditorialBody sections={[
    { heading: 'No enquiry form or online payment.', paragraphs: ['This website does not collect contact-form submissions, newsletter subscriptions, donations, hospital IDs, or medical information. There is no account system, analytics service, or tracking cookie installed by RootedRibbons.'] },
    { heading: 'Email is your choice.', paragraphs: ['The Contact page constructs our public email address in your browser after you click Reveal. You can then copy it or open your own email app. Clicking Copy uses the browser’s clipboard feature; if unavailable, you can select and copy the address yourself.', 'Writing to us sends your message through your chosen email provider. Your provider and our mailbox provider handle that email according to their own arrangements. Only share information needed for your enquiry; please do not include hospital identification, medical details, or payment information.'] },
    { heading: 'A calculator that stays on your device.', paragraphs: ['The starter-set calculator runs in your browser. We do not save its values to a database or browser storage. It is a planning tool, not a payment service.'] },
    { heading: 'Fonts, images, and hosting.', paragraphs: ['Manrope and Literata are downloaded at build time and served with the site through Next.js. Your browser does not need to contact Google Fonts to display them. Images are served locally and interface icons are included directly in the page.', 'The site is hosted on Vercel. Hosting infrastructure may keep standard technical access logs, such as request and IP information, needed to serve and protect the website.'] },
    { heading: 'Care-station records are separate.', paragraphs: ['A simple private distribution logbook is part of the pilot plan, not this website. Any care-station collection process and information handling will need to be explained before it begins.'] },
    { heading: 'Questions or requests.', paragraphs: ['Use the email reveal on the Contact page to ask about privacy or to request correction or removal of information you have shared with RootedRibbons. We will assess what is appropriate for the information involved.'] },
  ]} /></div></>;
}
