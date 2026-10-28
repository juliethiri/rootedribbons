import type { Metadata, Viewport } from 'next';
import { Manrope, Literata } from 'next/font/google';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { site } from '@/lib/site';
import { siteSchema } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
import { ContactProvider } from '@/components/contact-dialog';
import './globals.css';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const literata = Literata({ subsets: ['latin'], variable: '--font-literata', display: 'swap', style: ['normal', 'italic'] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'RootedRibbons | Maternal and baby essentials across the country', template: '%s | RootedRibbons' },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [{ url: '/brand/favicon.svg', type: 'image/svg+xml', sizes: 'any' }, { url: '/brand/favicon-32.png', type: 'image/png', sizes: '32x32' }],
    apple: [{ url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: { siteName: site.name, locale: 'en_NG', type: 'website', title: 'RootedRibbons | Maternal and baby essentials across the country', description: site.description },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#203e35', colorScheme: 'light' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NG" data-scroll-behavior="smooth" className={`${manrope.variable} ${literata.variable}`}><body><StructuredData data={siteSchema} /><ContactProvider><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /></ContactProvider></body></html>;
}
