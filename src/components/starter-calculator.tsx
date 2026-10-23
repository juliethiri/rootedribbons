'use client';

import { useState } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { clampSets, formatNaira, starterSetCost } from '@/lib/programme';
import { Icon } from '@/components/ui/icon';

export function StarterCalculator() {
  const [sets, setSets] = useState(1);
  const [input, setInput] = useState('1');
  function update(value: string | number) { const count = clampSets(value); setSets(count); setInput(String(count)); }

  return <div className="calculator"><div className="calculator-top"><p className="eyebrow">A PLANNING TOOL, NOT A CHECKOUT</p><Icon name="heart" size={24} /></div><h3>Small essentials.<br />Clear numbers.</h3><p className="calculator-description">Explore the quoted cost of diaper-and-wipes starter sets.</p><div className="amount-options" role="group" aria-label="Choose number of starter sets">{[1, 5, 10].map((count) => <button type="button" key={count} className={`amount-option ${sets === count ? 'selected' : ''}`} aria-pressed={sets === count} onClick={() => update(count)}>{count} {count === 1 ? 'set' : 'sets'}<span>{formatNaira(count * starterSetCost)}</span></button>)}</div><label htmlFor="set-quantity" className="quantity-label">Or choose a number of sets</label><div className="quantity-control"><button type="button" aria-label="One fewer starter set" disabled={sets === 1} onClick={() => update(sets - 1)}><Icon name="minus" /></button><input id="set-quantity" type="number" min={1} max={10000} step={1} inputMode="numeric" value={input} onChange={(event) => { setInput(event.target.value); if (event.target.value !== '') update(event.target.value); }} onBlur={() => update(input)} /><button type="button" aria-label="One more starter set" disabled={sets === 10000} onClick={() => update(sets + 1)}><Icon name="plus" /></button></div><div className="calculator-total" aria-live="polite" aria-atomic="true"><span>Quoted supply cost</span><strong>{formatNaira(sets * starterSetCost)}</strong></div><p className="calculator-note">Each set: 10 Maya small diapers + 40 Softcare wipes. Excludes transport and packaging. This is not the full care pack.</p><ButtonLink href="/contact">Enquire about contributing supplies</ButtonLink><p className="calculator-notice">We are not accepting financial donations yet.</p></div>;
}
