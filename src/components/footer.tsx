import Link from 'next/link';
import { Brand } from '@/components/brand';
import { navigation } from '@/lib/site';

export function Footer() {
  return <footer className="site-footer wrap"><div className="footer-main"><div><Brand /><p>Emergency baby essentials.<br />Keeping families together.</p></div><nav aria-label="Footer navigation"><Link href="/">Home</Link>{navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}<Link href="/contact">Contact</Link></nav><div className="footer-status"><span className="status-label"><span className="status-dot" /> PILOT IN PREPARATION</span><p>A community initiative in Nigeria.<br />Formal CAC registration is planned.<br />We are not accepting financial donations yet.</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} RootedRibbons. Made for a kinder beginning.</span><Link href="/our-work#impact">Our reporting approach</Link><Link href="/privacy">Privacy & your information</Link></div></footer>;
}
