import type { CSSProperties, ReactNode } from 'react';
import { ActionButton, type PageAction } from '@/components/ui/button';
import { MediaFrame } from '@/components/media-frame';
import type { EditorialImage } from '@/lib/content';

type HeroVariant = 'immersive' | 'split' | 'panel' | 'card' | 'plain';
type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image?: EditorialImage;
  action?: PageAction;
  focus?: string;
  variant?: HeroVariant;
  tone?: 'light' | 'sand';
  reverse?: boolean;
};

function HeroCopy({ eyebrow, title, description, action }: Omit<PageHeroProps, 'image' | 'focus' | 'variant' | 'tone' | 'reverse'>) {
  return <div className="hero-copy">
    <p className="eyebrow">{eyebrow}</p>
    <h1>{title}</h1>
    <p className="lead">{description}</p>
    {action && <div className="hero-actions"><ActionButton action={action} /></div>}
  </div>;
}

export function PageHero({ eyebrow, title, description, image, action, focus = '50% 50%', variant = 'immersive', tone = 'light', reverse = false }: PageHeroProps) {
  const copy = <HeroCopy eyebrow={eyebrow} title={title} description={description} action={action} />;
  const focusStyle = image ? ({ '--hero-focus': focus } as CSSProperties) : undefined;

  if (variant === 'split') {
    return <section className={`page-hero-split ${tone}${reverse ? ' reverse' : ''}`}>
      <div className="wrap page-hero-split-grid">
        <div className="page-hero-split-copy">{copy}</div>
        {image && <div className="page-hero-split-media"><MediaFrame image={image} priority sizes="(min-width: 800px) 50vw, 100vw" /></div>}
      </div>
    </section>;
  }

  if (variant === 'panel') {
    return <section className="page-hero-panel">
      {image && <div className="page-hero-panel-media"><MediaFrame image={image} priority sizes="(min-width: 800px) 55vw, 100vw" /></div>}
      <div className="page-hero-panel-copy">{copy}</div>
    </section>;
  }

  if (variant === 'plain') {
    return <section className="hero-stage page-hero-plain"><div className="home-hero wrap">{copy}</div></section>;
  }

  return <section className={`hero-stage page-hero-stage${variant === 'card' ? ' page-hero-card' : ''}`} style={focusStyle}>
    {image && <MediaFrame image={image} className="hero-documentary" priority sizes="100vw" />}
    <div className="home-hero wrap">{copy}</div>
  </section>;
}
