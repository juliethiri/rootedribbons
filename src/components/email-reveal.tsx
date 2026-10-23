'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/ui/icon';

export function EmailReveal() {
  const [address, setAddress] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const addressRef = useRef<HTMLInputElement>(null);

  function reveal() {
    // Construct only after a visitor clicks. No complete address or mailto in SSR HTML.
    setAddress(['info', ['rootedribbons', 'com'].join('.')].join('@'));
  }

  async function copy() {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setStatus('Email address copied.');
    } catch {
      addressRef.current?.focus();
      addressRef.current?.select();
      setStatus('Automatic copying is unavailable. The address is selected; use your device’s Copy command.');
    }
  }

  return <div className="email-reveal">
    <button className="button button-solid" type="button" aria-expanded={Boolean(address)} aria-controls="revealed-contact" onClick={reveal}>{address ? 'Email address revealed' : 'Reveal our email address'}{address && <Icon name="check" />}</button>
    <div id="revealed-contact" aria-live="polite">{address && <div className="revealed-contact"><label htmlFor="public-email">Our public contact email</label><input ref={addressRef} id="public-email" value={address} readOnly autoComplete="off" spellCheck={false} onFocus={(event) => event.currentTarget.select()} /><div className="contact-actions"><button type="button" className="button button-outline" onClick={copy}>Copy address <Icon name="copy" /></button><a className="button button-solid" href={`mailto:${address}`}>Open email app <Icon name="envelope" /></a></div></div>}</div>
    <p className="copy-status" role="status">{status}</p>
    <noscript><p>Enable JavaScript to reveal the email address. No enquiry form or payment is processed on this website.</p></noscript>
  </div>;
}
