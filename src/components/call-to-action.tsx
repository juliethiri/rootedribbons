import type { ReactNode } from 'react';
import { ActionButton, type PageAction } from '@/components/ui/button';
import { MediaFrame } from '@/components/media-frame';
import type { EditorialImage } from '@/lib/content';

type CallToActionProps = {
  eyebrow: string;
  title: ReactNode;
  note?: ReactNode;
  primary: PageAction;
  image?: EditorialImage;
  variant?: 'split' | 'panel' | 'banner' | 'inline';
};

export function CallToAction({ eyebrow, title, note, primary, image, variant = 'banner' }: CallToActionProps) {
  const copy = <div className="cta-copy">
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title}</h2>
    {note && <div className="cta-note">{note}</div>}
    <div className="cta-actions">
      <ActionButton action={primary} />
    </div>
  </div>;

  if (variant === 'split') {
    return <section className="closing cta-split"><div className="wrap cta-split-grid">
      {image && <div className="cta-split-media"><MediaFrame image={image} sizes="(min-width: 800px) 50vw, 100vw" /></div>}
      {copy}
    </div></section>;
  }

  if (variant === 'panel') {
    return <section className="closing cta-panel"><div className="wrap cta-panel-grid">{copy}</div></section>;
  }

  if (variant === 'inline') {
    return <section className="closing cta-inline"><div className="wrap cta-inline-grid">{copy}</div></section>;
  }

  return <section className="closing cta-banner"><div className="wrap cta-banner-grid">{copy}</div></section>;
}
