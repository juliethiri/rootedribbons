import type { Metadata, Viewport } from 'next';
import { Inter, Newsreader } from 'next/font/google';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { site } from '@/lib/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const newsreader = Newsreader({ subsets: ['latin'], variable: '--font-newsreader', display: 'swap', style: ['normal', 'italic'] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'RootedRibbons — Nurturing first steps', template: '%s | RootedRibbons' },
  description: site.description,
  applicationName: site.name,
  icons: { icon: '/assets/ribbon.svg' },
  openGraph: { siteName: site.name, locale: 'en_NG', type: 'website', title: 'RootedRibbons — Nurturing first steps', description: site.description },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#244b36', colorScheme: 'light' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${inter.variable} ${newsreader.variable}`}><body><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /></body></html>;
}
