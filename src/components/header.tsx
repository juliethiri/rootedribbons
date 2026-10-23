import Link from 'next/link';
import { Brand } from '@/components/brand';
import { Navigation } from '@/components/navigation';

export function Header() {
  return <>
    <div className="announcement"><span aria-hidden="true">✳</span><span>Small beginnings. Lifelong possibilities.</span><Link href="/our-work#pilot">Meet our pilot <span aria-hidden="true">↗</span></Link></div>
    <header className="site-header"><Brand /><Navigation /></header>
  </>;
}
