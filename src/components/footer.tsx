import Link from 'next/link';
import { Brand } from '@/components/brand';
import { navigation } from '@/lib/site';
import { ContactButton } from '@/components/contact-dialog';
import { ExternalLink } from '@/components/ui/external-link';

export function Footer() {
  return <footer className="site-footer wrap"><div className="footer-main"><div><Brand /><p>A maternal and newborn care initiative, gifting essentials and offering support to families across the country.</p></div><nav aria-label="Footer navigation"><Link href="/">Home</Link>{navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}<ContactButton>Contact</ContactButton></nav><div className="footer-status"><p className="eyebrow">ROOTED ACROSS THE COUNTRY</p><p>For mothers. For newborns.<br />Nurturing first steps.</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} RootedRibbons. Made with care by <ExternalLink className="footer-credit" href="https://julietedjere.com/">Juliet Edjere</ExternalLink>.</span><Link href="/privacy">Privacy & your information</Link></div></footer>;
}
