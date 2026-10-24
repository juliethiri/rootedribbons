'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navigation } from '@/lib/site';
import { Icon } from '@/components/ui/icon';
import { ContactButton } from '@/components/contact-dialog';

export function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus(); }
    };
    const handleOutside = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node) && !menuButton.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1100px)');
    const handleResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener('keydown', handleEscape);
    document.addEventListener('pointerdown', handleOutside);
    desktop.addEventListener('change', handleResize);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('pointerdown', handleOutside);
      desktop.removeEventListener('change', handleResize);
    };
  }, [open]);

  return <>
    <button ref={menuButton} className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}><Icon name={open ? 'x' : 'list'} size={24} /></button>
    <nav ref={nav} id="main-navigation" aria-label="Main navigation" className={open ? 'navigation is-open' : 'navigation'} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== menuButton.current) setOpen(false); }}>
      {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? 'page' : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}
      <ContactButton className="button button-solid nav-contact" onClick={() => setOpen(false)}>Contact us to help</ContactButton>
    </nav>
  </>;
}
