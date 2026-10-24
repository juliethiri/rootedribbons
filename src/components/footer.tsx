import Link from 'next/link';
import { Brand } from '@/components/brand';
import { navigation } from '@/lib/site';
import { ContactButton } from '@/components/contact-dialog';

export function Footer() {
  return <footer className="site-footer wrap"><div className="footer-main"><div><Brand /><p>Emergency baby essentials.<br />Keeping families together.</p></div><nav aria-label="Footer navigation"><Link href="/">Home</Link>{navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}<ContactButton>Contact</ContactButton></nav><div className="footer-status"><p className="eyebrow">ROOTED IN NIGERIA</p><p>For mothers. For newborns.<br />For a kinder beginning.</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} RootedRibbons. Made for a kinder beginning.</span><Link href="/privacy">Privacy & your information</Link></div></footer>;
}
