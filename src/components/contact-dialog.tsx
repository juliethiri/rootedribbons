'use client';

import { createContext, useContext, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { Icon } from '@/components/ui/icon';

const ContactContext = createContext<(() => void) | null>(null);

export function ContactButton({ children, onClick, ...props }: ComponentProps<'button'>) {
  const open = useContext(ContactContext);
  return <button {...props} type="button" aria-haspopup="dialog" onClick={(event) => { onClick?.(event); open?.(); }}>{children}</button>;
}

export function ContactProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const previousOverflow = useRef('');
  const [address, setAddress] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  function open() {
    trigger.current = document.activeElement as HTMLElement;
    // Construct only in response to a click, never in the initial HTML.
    setAddress(['info', ['rootedribbons', 'com'].join('.')].join('@'));
    setStatus('');
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.showModal();
  }

  function closed() {
    setAddress(null);
    setStatus('');
    document.body.style.overflow = previousOverflow.current;
    const target = trigger.current?.getClientRects().length ? trigger.current : document.querySelector<HTMLButtonElement>('.menu-toggle');
    target?.focus({ preventScroll: true });
  }

  async function copy() {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setStatus('Email address copied.');
    } catch {
      input.current?.focus();
      input.current?.select();
      setStatus('Automatic copying is unavailable. The address is selected; use your device’s Copy command.');
    }
  }

  return <ContactContext.Provider value={open}>
    {children}
    <dialog ref={dialog} className="contact-dialog" aria-labelledby="contact-title" aria-describedby="contact-description" onClose={closed} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={(event) => {
      if (event.key !== 'Tab') return;
      const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, input, a[href]');
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }}>
      <div className="contact-dialog-panel">
        <button type="button" className="contact-dialog-close" aria-label="Close contact" autoFocus onClick={() => dialog.current?.close()}><Icon name="x" size={24} /></button>
        <p className="eyebrow">WRITE TO ROOTEDRIBBONS</p>
        <h2 id="contact-title">Let’s make<br /><em>a beginning.</em></h2>
        <p id="contact-description">Have an idea, a useful connection, or a little time to give? Send us a note.</p>
        {address && <div className="revealed-contact"><label htmlFor="public-email">Our email address</label><input ref={input} id="public-email" value={address} readOnly autoComplete="off" spellCheck={false} onFocus={(event) => event.currentTarget.select()} /><div className="contact-actions"><button type="button" className="button button-outline" onClick={copy}>Copy address <Icon name="copy" /></button><a className="button button-solid" href={`mailto:${address}`}>Open email app <Icon name="envelope" /></a></div></div>}
        <p className="copy-status" role="status">{status}</p>
      </div>
    </dialog>
  </ContactContext.Provider>;
}
